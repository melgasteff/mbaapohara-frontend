import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCircleAlert } from '@lucide/angular';
import { Observable } from 'rxjs';
import { apiErrorMessage } from '../../../core/api/api-error';
import { CompaniesApi } from '../../../core/api/companies-api';
import { SectorsApi } from '../../../core/api/sectors-api';
import { SaveOffice } from '../../../core/models/company';
import { CityPicker } from '../../../shared/ui/city-picker/city-picker';
import { PageState } from '../../../shared/ui/page-state/page-state';

/**
 * Proponer una empresa con su primer local, o un local para una empresa aprobada (`?empresa=<id>`), desde el paso 1
 * del asistente. Usa POST /companies y POST /companies/:id/offices: lo propuesto queda pendiente hasta que lo apruebe
 * el administrador (D10), y recién entonces se puede reseñar.
 */
@Component({
  selector: 'app-propose-place',
  imports: [ReactiveFormsModule, RouterLink, CityPicker, PageState, LucideArrowLeft, LucideCircleAlert],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    h1, p { margin: 0; }
    .page { max-width: 640px; display: flex; flex-direction: column; gap: var(--space-5); padding-top: var(--space-6); padding-bottom: var(--space-8); }
    .back { display: inline-flex; align-items: center; gap: var(--space-1); align-self: flex-start; }
    .title { font-size: 30px; line-height: 36px; font-weight: 700; letter-spacing: -.02em; }
    .lead { margin-top: var(--space-2); font-size: 16px; line-height: 24px; color: var(--noche-suave); }
    form { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-5) var(--space-4); border-radius: var(--radio-md); background: var(--blanco); }
    fieldset { display: flex; flex-direction: column; gap: var(--space-4); margin: 0; padding: 0; border: 0; }
    legend { margin-bottom: var(--space-3); padding: 0; font-size: 19px; line-height: 26px; font-weight: 700; }
    .mb-field { width: 100%; }
    .mb-field-error .mb-help, .error { color: var(--naranja-texto); font-weight: 600; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .failure { display: flex; align-items: center; gap: var(--space-2); padding: var(--space-3) 14px; border-radius: var(--radio-sm); background: var(--naranja-suave); font-size: 15px; line-height: 22px; }
    .failure svg { flex: none; color: var(--naranja-texto); }
    .done { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-4); }
    .done p { font-size: 16px; line-height: 24px; }
    @media (min-width: 760px) {
      .page { padding-top: var(--space-7); }
      .title { font-size: 36px; line-height: 42px; }
      form { padding: var(--space-5); }
    }
  `,
  template: `
    <div class="mb-wrap page">
      <a class="mb-enlace back" routerLink="/publicar"><svg lucideArrowLeft [size]="16" aria-hidden="true"></svg>Volver a tu reseña</a>

      <div>
        <h1 class="title">{{ forOffice() ? 'Proponé un local' : 'Proponé una empresa' }}</h1>
        @if (forOffice()) {
          @if (company.hasValue()) {
            <p class="lead">Para «{{ company.value().nombre }}». El administrador lo revisa antes de que aparezca en la lista.</p>
          }
        } @else {
          <p class="lead">Con el local donde trabajaste o trabajás. El administrador la revisa antes de que aparezca en la lista.</p>
        }
      </div>

      @if (forOffice() && company.error()) {
        <app-page-state kind="error" title="No encontramos esa empresa." (retry)="company.reload()" />
      } @else if (sent(); as name) {
        <div class="done" role="status">
          <p class="mb-aviso">Recibimos tu propuesta de «{{ name }}». Quedó pendiente de aprobación.</p>
          <p>Cuando el administrador la apruebe, la vas a encontrar en el paso 1 y vas a poder escribir tu reseña. Si es un
            duplicado o no es un lugar de trabajo real, no se publica.</p>
          <a class="mb-btn mb-btn-primary" routerLink="/publicar">Volver a tu reseña</a>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          @if (!forOffice()) {
            <fieldset>
              <legend>La empresa</legend>
              <div class="mb-field" [class.mb-field-error]="show(form.controls.nombre)">
                <label for="empresa-nombre">Nombre comercial</label>
                <input id="empresa-nombre" class="mb-input" formControlName="nombre" maxlength="120" placeholder="Ej.: Supermercado Central" />
                @if (show(form.controls.nombre)) {
                  <span class="mb-help"><svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>Escribí el nombre de la empresa.</span>
                }
              </div>
              <div class="mb-field" [class.mb-field-error]="show(form.controls.idRubro)">
                <label for="empresa-rubro">Rubro</label>
                <select id="empresa-rubro" class="mb-input" formControlName="idRubro">
                  <option [ngValue]="null" disabled>Elegí el rubro</option>
                  @for (sector of sectors.hasValue() ? sectors.value().data : []; track sector.id) {
                    <option [ngValue]="sector.id">{{ sector.nombre }}</option>
                  }
                </select>
                @if (show(form.controls.idRubro)) {
                  <span class="mb-help"><svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>Elegí el rubro.</span>
                }
              </div>
            </fieldset>
          }

          <fieldset formGroupName="local">
            <legend>{{ forOffice() ? 'El local' : 'Su local' }}</legend>
            <div class="mb-field" [class.mb-field-error]="show(form.controls.local.controls.nombre)">
              <label for="local-nombre">Nombre del local</label>
              <input id="local-nombre" class="mb-input" formControlName="nombre" maxlength="120" placeholder="Ej.: Sucursal San Lorenzo" />
              @if (show(form.controls.local.controls.nombre)) {
                <span class="mb-help"><svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>Escribí el nombre del local.</span>
              }
            </div>
            <app-city-picker formControlName="idCiudad" [invalid]="show(form.controls.local.controls.idCiudad)" />
            @if (show(form.controls.local.controls.idCiudad)) {
              <p class="mb-help error"><svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>Elegí la ciudad.</p>
            }
            <div class="mb-field">
              <label for="local-ref">Referencia (opcional)</label>
              <input id="local-ref" class="mb-input" formControlName="direccionReferencia" maxlength="200" placeholder="Ej.: Avda. España casi Brasil" />
            </div>
          </fieldset>

          <div role="status">
            @if (error(); as message) {
              <p class="failure"><svg lucideCircleAlert [size]="16" aria-hidden="true"></svg>{{ message }}</p>
            }
          </div>

          <div class="actions">
            <button type="submit" class="mb-btn mb-btn-primary">{{ sending() ? 'Enviando…' : 'Enviar propuesta' }}</button>
            <a class="mb-btn mb-btn-texto" routerLink="/publicar">Cancelar</a>
          </div>
        </form>
      }
    </div>
  `,
})
export class ProposePlace {
  /** Id de la empresa a la que se le propone un local (parámetro `?empresa=`); sin él, se propone una empresa. */
  readonly empresa = input<string | undefined>();
  /** Lo que la persona buscó en el paso 1, para no escribirlo de nuevo (parámetro `?nombre=`). */
  readonly nombre = input<string | undefined>();

  private readonly api = inject(CompaniesApi);
  protected readonly sectors = inject(SectorsApi).allResource();

  private readonly companyId = computed(() => {
    const id = Number(this.empresa());
    return Number.isInteger(id) && id > 0 ? id : undefined;
  });
  protected readonly forOffice = computed(() => this.companyId() !== undefined);
  protected readonly company = this.api.detailResource(this.companyId);

  protected readonly form = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(120)] }),
    idRubro: new FormControl<number | null>(null, Validators.required),
    local: new FormGroup({
      nombre: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(120)] }),
      idCiudad: new FormControl<number | null>(null, Validators.required),
      direccionReferencia: new FormControl('', { nonNullable: true, validators: Validators.maxLength(200) }),
    }),
  });
  protected readonly submitted = signal(false);
  protected readonly sending = signal(false);
  /** Nombre de lo propuesto, cuando la API lo aceptó. */
  protected readonly sent = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);

  constructor() {
    effect(() => {
      const office = this.forOffice();
      const name = this.nombre()?.trim();
      untracked(() => {
        // Al proponer un local, los datos de la empresa no se piden.
        for (const control of [this.form.controls.nombre, this.form.controls.idRubro]) {
          if (office) control.disable();
          else control.enable();
        }
        if (!office && name && !this.form.controls.nombre.value) this.form.controls.nombre.setValue(name.slice(0, 120));
      });
    });
  }

  protected show(control: FormControl<unknown>): boolean {
    return control.invalid && (control.touched || this.submitted());
  }

  protected submit(): void {
    // Un doble clic no la envía dos veces; el botón no se deshabilita.
    if (this.sending()) return;
    this.submitted.set(true);
    this.error.set(null);
    if (this.form.invalid) return;
    const { nombre, idRubro, local } = this.form.getRawValue();
    const office: SaveOffice = {
      nombre: local.nombre.trim(),
      idCiudad: local.idCiudad!,
      ...(local.direccionReferencia.trim() ? { direccionReferencia: local.direccionReferencia.trim() } : {}),
    };
    const id = this.companyId();
    const request: Observable<{ nombre: string }> =
      id !== undefined ? this.api.proposeOffice(id, office) : this.api.propose({ nombre: nombre.trim(), idRubro: idRubro!, local: office });
    this.sending.set(true);
    request.subscribe({
      next: (created) => {
        this.sending.set(false);
        this.sent.set(created.nombre);
      },
      error: (error: unknown) => {
        this.sending.set(false);
        this.error.set(apiErrorMessage(error));
      },
    });
  }
}
