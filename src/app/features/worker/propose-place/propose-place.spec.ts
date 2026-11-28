import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProposePlace } from './propose-place';

const PAGE = (data: unknown[]) => ({ data, total: data.length, page: 1, pageSize: 100 });

describe('Proponer una empresa o un local', () => {
  let fixture: ComponentFixture<ProposePlace>;
  let http: HttpTestingController;
  const el = () => fixture.nativeElement as HTMLElement;
  const text = () => (el().textContent ?? '').replace(/\s+/g, ' ');
  const field = <T extends HTMLElement = HTMLInputElement>(selector: string) => el().querySelector<T>(selector)!;

  /** Responde los catálogos (rubros, departamentos, ciudades) y el detalle de la empresa. */
  async function settle(): Promise<void> {
    for (let round = 0; round < 4; round++) {
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve));
      for (const request of http.match((r) => r.method === 'GET')) {
        const url = request.request.url;
        if (url.endsWith('/sectors')) request.flush(PAGE([{ id: 3, nombre: 'Panaderías' }]));
        else if (url.includes('/departments') && url.endsWith('/cities')) request.flush(PAGE([{ id: 7, nombre: 'Coronel Oviedo' }]));
        else if (url.includes('/departments')) request.flush(PAGE([{ id: 5, nombre: 'Caaguazú' }]));
        else if (url.includes('/cities')) request.flush(PAGE([{ id: 7, nombre: 'Coronel Oviedo' }]));
        else if (url.endsWith('/companies/4')) request.flush({ id: 4, nombre: 'Empresa Ejemplo', locales: [] });
        else request.flush({});
      }
    }
    fixture.detectChanges();
  }
  async function open(inputs: Record<string, unknown> = {}): Promise<void> {
    fixture = TestBed.createComponent(ProposePlace);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    await settle();
  }
  function type(selector: string, value: string): void {
    const input = field(selector);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
  function choose(selector: string, index: number): void {
    const select = field<HTMLSelectElement>(selector);
    select.selectedIndex = index;
    select.dispatchEvent(new Event('change'));
  }
  async function fillOffice(): Promise<void> {
    type('#local-nombre', 'Sucursal Ejemplo');
    choose('select[id$="-dep"]', 1);
    await settle();
    choose('select[id$="-city"]', 1);
  }
  async function send(): Promise<void> {
    field('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await settle();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('sin datos, dice qué falta y no envía nada', async () => {
    await open();
    await send();
    expect(text()).toContain('Escribí el nombre de la empresa.');
    expect(text()).toContain('Elegí el rubro.');
    expect(text()).toContain('Escribí el nombre del local.');
    expect(text()).toContain('Elegí la ciudad.');
    http.expectNone((r) => r.method === 'POST');
  });

  it('propone la empresa con su primer local y avisa que queda pendiente', async () => {
    await open({ nombre: 'Panadería Ejemplo' });
    expect(field('#empresa-nombre').value).toBe('Panadería Ejemplo');
    choose('#empresa-rubro', 1);
    await fillOffice();
    await send();

    const req = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/companies'));
    expect(req.request.body).toEqual({ nombre: 'Panadería Ejemplo', idRubro: 3, local: { nombre: 'Sucursal Ejemplo', idCiudad: 7 } });
    req.flush({ id: 9, nombre: 'Panadería Ejemplo' });
    await settle();
    expect(text()).toContain('Recibimos tu propuesta de «Panadería Ejemplo». Quedó pendiente de aprobación.');
  });

  it('con ?empresa= propone solo el local de esa empresa', async () => {
    await open({ empresa: '4' });
    expect(text()).toContain('Proponé un local');
    expect(text()).toContain('Para «Empresa Ejemplo»');
    expect(el().querySelector('#empresa-nombre')).toBeNull();
    await fillOffice();
    type('#local-ref', '  Frente a la plaza  ');
    await send();

    const req = http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/companies/4/offices'));
    expect(req.request.body).toEqual({ nombre: 'Sucursal Ejemplo', idCiudad: 7, direccionReferencia: 'Frente a la plaza' });
    req.flush({ id: 11, nombre: 'Sucursal Ejemplo' });
    await settle();
    expect(text()).toContain('Recibimos tu propuesta de «Sucursal Ejemplo»');
  });

  it('si la API la rechaza (por ejemplo, repetida), muestra el motivo y deja el formulario', async () => {
    await open({ empresa: '4' });
    await fillOffice();
    await send();
    http
      .expectOne((r) => r.method === 'POST')
      .flush({ message: 'Ya existe un local con ese nombre en esta empresa.' }, { status: 409, statusText: 'Conflict' });
    await settle();
    expect(text()).toContain('Ya existe un local con ese nombre en esta empresa.');
    expect(el().querySelector('form')).not.toBeNull();
  });
});
