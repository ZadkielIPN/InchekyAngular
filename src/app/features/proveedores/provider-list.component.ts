import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProviderService } from './provider.service';
import { Proveedor, PageResponse } from '../../core/models/api.models';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { apiErrorMessage } from '../../core/utils/api-error-message';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-provider-list',
  standalone: true,
  imports: [RouterLink, LoadingComponent, FormsModule],
  templateUrl: './provider-list.component.html',
})
export class ProviderListComponent {
  private readonly service = inject(ProviderService);
  readonly data = signal<PageResponse<Proveedor> | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly isAdmin = inject(AuthService).hasRole('ADMINISTRADOR');
  page = 0;
  query = '';
  constructor() {
    this.load();
  }
  load() {
    this.error.set('');
    this.loading.set(true);
    this.service
      .list(this.page, this.query)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (value) => this.data.set(value),
        error: (error) => this.error.set(apiErrorMessage(error, 'No se pudieron cargar los proveedores.')),
      });
  }
  remove(id: number) {
    if (!confirm('¿Desactivar este proveedor? No se eliminará físicamente y seguirá disponible para consulta.')) {
      return;
    }
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: (error) => this.error.set(apiErrorMessage(error, 'No se pudo desactivar el proveedor.')),
    });
  }
  search() {
    this.page = 0;
    this.load();
  }
  next() {
    if (!this.data()?.last) {
      this.page++;
      this.load();
    }
  }
  previous() {
    if (this.page) {
      this.page--;
      this.load();
    }
  }
}
