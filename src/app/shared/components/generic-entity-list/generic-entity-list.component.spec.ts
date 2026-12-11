import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { GenericEntityListComponent } from './generic-entity-list.component';

describe('GenericEntityListComponent lifecycle actions', () => {
  const route: { snapshot: { data: Record<string, unknown> } } = {
    snapshot: {
      data: {
        title: 'Usuarios',
        endpoint: 'usuarios',
        columns: ['nombre'],
        statusField: 'activo',
        canCreate: false,
        canEdit: false,
        canDelete: false,
      },
    },
  };
  const page = {
    content: [
      { id: 1, nombre: 'Activo', activo: true },
      { id: 2, nombre: 'Inactivo', activo: false },
    ],
    totalElements: 2,
    totalPages: 1,
    number: 0,
    size: 20,
    first: true,
    last: true,
  };
  const api = {
    list: vi.fn(() => of(page)),
    patch: vi.fn(() => of({})),
    delete: vi.fn(() => of(void 0)),
  };
  const auth = { hasRole: (role: string) => role === 'ADMINISTRADOR' };

  beforeEach(async () => {
    route.snapshot.data = {
      title: 'Usuarios',
      endpoint: 'usuarios',
      columns: ['nombre'],
      statusField: 'activo',
      canCreate: false,
      canEdit: false,
      canDelete: false,
    };
    api.list.mockClear();
    api.patch.mockClear();
    api.delete.mockClear();
    await TestBed.configureTestingModule({
      imports: [GenericEntityListComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: route },
        { provide: ApiService, useValue: api },
        { provide: AuthService, useValue: auth },
      ],
    }).compileComponents();
  });

  afterEach(() => vi.restoreAllMocks());

  it('shows inactive users while allowing them to be reactivated through the state endpoint', () => {
    const fixture = TestBed.createComponent(GenericEntityListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Inactivo');
    expect(fixture.nativeElement.querySelector('tbody tr.table-secondary')).not.toBeNull();

    fixture.componentInstance.setUserStatus(page.content[1]);

    expect(api.patch).toHaveBeenCalledWith('usuarios/2/estado', { activo: true });
    expect(api.delete).not.toHaveBeenCalled();
  });

  it('explains that deactivation is not physical deletion', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(GenericEntityListComponent);

    fixture.componentInstance.setUserStatus(page.content[0]);

    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('No se eliminará físicamente'));
    expect(api.patch).toHaveBeenCalledWith('usuarios/1/estado', { activo: false });
  });

  it('confirms that supply deletion attempts to restore inventory', () => {
    route.snapshot.data = {
      title: 'Abastecimientos',
      endpoint: 'abastecimientos',
      columns: ['fecha'],
      canEdit: false,
      deletionPolicy: 'restore-inventory',
    };
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(GenericEntityListComponent);

    fixture.componentInstance.remove({ id: 7 });

    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('restaurar al inventario'));
    expect(api.delete).toHaveBeenCalledWith('abastecimientos/7');
  });

  it('explains that deleting a promotion only deactivates it', () => {
    route.snapshot.data = {
      title: 'Promociones',
      endpoint: 'promociones',
      columns: ['nombre'],
      statusField: 'activa',
      deletionPolicy: 'deactivate',
    };
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(GenericEntityListComponent);

    fixture.componentInstance.remove({ id: 8, activa: true });

    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('No se eliminará físicamente'));
    expect(api.delete).toHaveBeenCalledWith('promociones/8');
  });

  it('does not render a delete action for sales', () => {
    route.snapshot.data = {
      title: 'Ventas',
      endpoint: 'ventas',
      columns: ['id'],
      canEdit: false,
      canDelete: false,
      deletionPolicy: 'none',
    };
    const fixture = TestBed.createComponent(GenericEntityListComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('button[aria-label*="Eliminar"]')).toBeNull();
  });
});
