import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { LoadingComponent } from '../loading/loading.component';
import { PageResponse, Usuario, UsuarioEstadoRequest } from '../../../core/models/api.models';
import { AuthService } from '../../../core/services/auth.service';
import { apiErrorMessage } from '../../../core/utils/api-error-message';
import { finalize, Subject, debounceTime, distinctUntilChanged } from 'rxjs';

type DeletionPolicy = 'deactivate' | 'restore-inventory' | 'none';

@Component({
  selector: 'app-generic-entity-list',
  standalone: true,
  imports: [RouterLink, LoadingComponent, FormsModule],
  templateUrl: './generic-entity-list.component.html',
})
export class GenericEntityListComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly auth = inject(AuthService);
  readonly title = this.route.snapshot.data['title'] as string;
  readonly endpoint = this.route.snapshot.data['endpoint'] as string;
  readonly columns = this.route.snapshot.data['columns'] as string[];
  readonly statusField = this.route.snapshot.data['statusField'] as 'activo' | 'activa' | undefined;
  readonly deletionPolicy = this.route.snapshot.data['deletionPolicy'] as DeletionPolicy | undefined;
  readonly searchPlaceholder = this.route.snapshot.data['searchPlaceholder'] as string
    ?? 'Buscar por nombre, correo o descripción...';
  readonly isAdmin = this.auth.hasRole('ADMINISTRADOR');
  readonly canCreate = this.route.snapshot.data['canCreate'] !== false
    && (this.isAdmin || this.endpoint === 'ventas');
  readonly canEdit = this.route.snapshot.data['canEdit'] !== false && this.isAdmin;
  readonly canDelete = this.route.snapshot.data['canDelete'] !== false
    && this.deletionPolicy !== undefined
    && this.deletionPolicy !== 'none'
    && this.isAdmin;
  readonly canChangeUserStatus = this.isAdmin
    && ['usuarios', 'clientes', 'cajeros', 'administradores'].includes(this.endpoint);
  readonly page = signal<PageResponse<Record<string, unknown>> | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  currentPage = 0;
  query = '';
  private readonly salesSearch$ = new Subject<string>();

  displayColumn(column: string) {
    const labels: Record<string, string> = {
      cajeroNombre: 'Cajero',
      clienteNombre: 'Cliente',
      proveedorNombre: 'Proveedor',
      descuento: 'Descuentos',
      puntosGanados: 'Puntos ganados',
    };
    if (labels[column]) return labels[column];

    return column
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (value) => value.toUpperCase());
  }

  displayValue(item: Record<string, unknown>, column: string) {
    const value = item[column];
    if (value !== undefined && value !== null && value !== '') return value;

    const idColumn = column.replace(/Nombre$/, 'Id');
    return item[idColumn] ?? '';
  }

  constructor() {
    this.load();
    this.salesSearch$
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((query) => {
        this.query = query;
        this.currentPage = 0;
        this.load();
      });
  }

  load() {
    this.error.set('');
    this.loading.set(true);
    this.api
      .list<Record<string, unknown>>(this.endpoint, this.currentPage, 20, { q: this.query })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (value) => this.page.set(value),
        error: (error) => this.error.set(apiErrorMessage(error, 'No se pudo cargar la información.')),
      });
  }

  search() {
    this.currentPage = 0;
    this.load();
  }

  onQueryChange(value: string) {
    if (this.endpoint === 'ventas') {
      this.query = value;
      this.salesSearch$.next(value);
    }
  }

  isInactive(item: Record<string, unknown>) {
    return this.statusField !== undefined && item[this.statusField] === false;
  }

  setUserStatus(item: Record<string, unknown>) {
    const id = item['id'];
    const activo = item['activo'];
    if (typeof id !== 'number' || typeof activo !== 'boolean') return;

    const nextState = !activo;
    if (!nextState && !confirm('¿Desactivar este usuario? No se eliminará físicamente y podrás volver a activarlo.')) {
      return;
    }

    const request: UsuarioEstadoRequest = { activo: nextState };
    this.api.patch<Usuario>(`usuarios/${id}/estado`, request).subscribe({
      next: () => this.load(),
      error: (error) => this.error.set(apiErrorMessage(error, 'No se pudo cambiar el estado del usuario.')),
    });
  }

  remove(item: Record<string, unknown>) {
    const id = item['id'];
    if (typeof id !== 'number') return;

    const confirmation = this.deletionPolicy === 'restore-inventory'
      ? '¿Eliminar este abastecimiento? Se intentará restaurar al inventario las cantidades registradas; si ya fueron utilizadas, el servidor puede rechazar la operación.'
      : `¿Desactivar ${this.endpoint === 'promociones' ? 'esta promoción' : 'este registro'}? No se eliminará físicamente y seguirá disponible para consulta.`;
    if (!confirm(confirmation)) return;

    this.api.delete(`${this.endpoint}/${id}`).subscribe({
      next: () => this.load(),
      error: (error) => this.error.set(apiErrorMessage(error, 'No se pudo completar la operación.')),
    });
  }

  next() {
    if (this.page() && !this.page()!.last) {
      this.currentPage++;
      this.load();
    }
  }

  previous() {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.load();
    }
  }
}
