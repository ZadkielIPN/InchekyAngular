import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from './product.service';
import { PageResponse, Producto } from '../../core/models/api.models';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { AuthService } from '../../core/services/auth.service';
import { apiErrorMessage } from '../../core/utils/api-error-message';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LoadingComponent],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  private readonly service = inject(ProductService);
  readonly data = signal<PageResponse<Producto> | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly isAdmin = inject(AuthService).hasRole('ADMINISTRADOR');
  query = '';
  page = 0;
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
        error: (error) => this.error.set(apiErrorMessage(error, 'No se pudieron cargar los productos.')),
      });
  }
  search() {
    this.page = 0;
    this.load();
  }
  remove(id: number) {
    if (!confirm('¿Desactivar este producto? No se eliminará físicamente y seguirá disponible para consulta.')) {
      return;
    }
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: (error) => this.error.set(apiErrorMessage(error, 'No se pudo desactivar el producto.')),
    });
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
