import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideScale } from '@lucide/angular';
import { InfoPage } from '../info-page/info-page';
import { RIGHTS } from './rights.data';

/**
 * «Conocé tus derechos» (RF7, tarea 3.7): qué dice la ley sobre cada criterio de la reseña. Cada derecho tiene como
 * ancla el código del criterio (`/derechos#JL07`), que es como lo enlaza el paso 3 del asistente.
 */
@Component({
  selector: 'app-rights',
  imports: [RouterLink, InfoPage, LucideScale],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../legal/info-content.css',
  styles: `
    .rights { list-style: none; padding: 0; border-top: 1px solid var(--linea); }
    /* Mismo aire que las secciones al llegar por un ancla: el router no mira scroll-margin. */
    .right { display: flex; flex-direction: column; gap: var(--space-2); margin-top: calc(-1 * var(--space-5)); padding: calc(var(--space-5) + 18px) 0 18px; border-bottom: 1px solid var(--linea); }
    .right:focus { outline: none; }
    .right:target h3 { color: var(--azul-texto); }
    .right h3 { font-size: 18px; line-height: 24px; color: var(--noche); }
    .right p { font-size: 16px; line-height: 26px; color: var(--noche); }
    .code { margin-right: var(--space-2); font-size: 14px; font-weight: 600; color: var(--noche-suave); }
    .source { display: inline-flex; align-items: flex-start; gap: var(--space-2); font-size: 14px; line-height: 20px; font-weight: 600; color: var(--azul-texto); }
    .source svg { flex: none; margin-top: 1px; }
    .note { padding: var(--space-2) var(--space-3); border-radius: var(--radio-xs); background: var(--amarillo-suave); font-size: 15px; line-height: 22px; }
  `,
  template: `
    <app-info-page page="derechos">
      @for (category of categories; track category.codigo) {
        <section [id]="category.codigo" tabindex="-1" [attr.aria-labelledby]="category.codigo + '-titulo'">
          <h2 [id]="category.codigo + '-titulo'" class="info-h2">{{ category.nombre }}</h2>
          <ul class="rights">
            @for (right of category.derechos; track right.codigo) {
              <li class="right" [id]="right.codigo" tabindex="-1">
                <h3><span class="code">{{ right.codigo }}</span>{{ right.titulo }}</h3>
                <p>{{ right.explicacion }}</p>
                @if (right.nota; as nota) { <p class="note">{{ nota }}</p> }
                <span class="source"><svg lucideScale [size]="16" aria-hidden="true"></svg><span><span class="visually-hidden">Fuente: </span>{{ right.fuente }}</span></span>
              </li>
            }
          </ul>
        </section>
      }
      <p class="small">
        Resumen de la Ley 213/93 (Código del Trabajo) con los cambios de la Ley 496/95, de la Ley 5508/15 y del régimen del IPS
        (Decreto-Ley 1860/50, en el texto de la Ley 98/92), según los textos publicados por la Biblioteca y Archivo Central del
        Congreso Nacional. ¿Trabajaste en algún lugar? <a routerLink="/publicar">Contá cómo se cumplieron</a>.
      </p>
    </app-info-page>
  `,
})
export class Rights {
  protected readonly categories = RIGHTS;
}
