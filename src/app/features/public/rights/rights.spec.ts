import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Rights } from './rights';
import { RIGHT_CODES, RIGHTS } from './rights.data';

/** Los 23 criterios de la semilla del backend (docs/datos/criterios-provisionales.json, confirmados el 25/11). */
const CRITERIA: Record<string, string[]> = {
  CONTRATACION_PAGOS: ['CP01', 'CP02', 'CP03', 'CP04', 'CP05', 'CP06', 'CP07', 'CP08', 'CP09'],
  JORNADA_LICENCIAS: ['JL01', 'JL02', 'JL03', 'JL04', 'JL05', 'JL06', 'JL07'],
  SEGURIDAD_TRATO: ['ST01', 'ST02', 'ST03', 'ST04', 'ST05', 'ST06', 'ST07'],
};

describe('Conocé tus derechos (RF7)', () => {
  it('cada criterio de la reseña tiene su derecho, en su categoría y en el mismo orden', () => {
    const data = Object.fromEntries(RIGHTS.map((category) => [category.codigo, category.derechos.map((right) => right.codigo)]));
    expect(data).toEqual(CRITERIA);
    expect(RIGHT_CODES.size).toBe(23);
  });

  it('cada derecho explica qué garantiza la ley y cita la fuente', () => {
    for (const right of RIGHTS.flatMap((category) => category.derechos)) {
      expect(right.titulo.length, right.codigo).toBeGreaterThan(3);
      expect(right.explicacion.length, right.codigo).toBeGreaterThan(60);
      expect(right.fuente, right.codigo).toMatch(/(Código del Trabajo|Ley \d+\/\d+|Decreto-Ley \d+\/\d+), (art|arts)\. \d+/);
    }
  });

  // CP-RF7-01: consultar el derecho laboral vinculado a un criterio.
  it('CP-RF7-01: /derechos#JL07 muestra el contenido y el artículo de ley del criterio', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'derechos', component: Rights }])] });
    const harness = await RouterTestingHarness.create('/derechos#JL07');
    const el = harness.routeNativeElement as HTMLElement;
    const right = el.querySelector('#JL07')!;
    expect(right.textContent).toContain('Maternidad y paternidad');
    expect(right.textContent).toContain('18 semanas');
    expect(right.querySelector('.source')?.textContent).toContain('Ley 5508/15, arts. 11, 12 y 13');
    expect(right.closest('section')?.id).toBe('JORNADA_LICENCIAS');
    expect(el.querySelectorAll('.right').length).toBe(23);
  });
});
