import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { OperationService } from './operation.service';
import { SupplyFormComponent } from './supply-form.component';

describe('SupplyFormComponent active references', () => {
  const product = (id: number, activo: boolean) => ({
    id,
    nombre: `Producto ${id}`,
    descripcion: '',
    precio: 1,
    stock: 5,
    peso: 1,
    activo,
    codigoBarras: `${id}`,
    unidadMedida: 'PIEZA' as const,
  });
  const provider = (id: number, activo: boolean) => ({
    id,
    nombre: `Proveedor ${id}`,
    activo,
  });
  const operations = {
    products: vi.fn(() => of([product(1, true), product(2, false)])),
    providers: vi.fn(() => of({
      content: [provider(3, true), provider(4, false)],
      totalElements: 2,
      totalPages: 1,
      number: 0,
      size: 10,
      first: true,
      last: true,
    })),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplyFormComponent],
      providers: [
        provideRouter([]),
        { provide: OperationService, useValue: operations },
      ],
    }).compileComponents();
  });

  it('offers only active products and providers', () => {
    const component = TestBed.createComponent(SupplyFormComponent).componentInstance;

    expect(component.productOptions().map((option) => option.id)).toEqual([1]);
    expect(component.providerOptions().map((option) => option.id)).toEqual([3]);
  });
});
