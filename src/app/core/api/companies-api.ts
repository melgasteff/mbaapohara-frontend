import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CompaniesQuery,
  Company,
  CompanyDetail,
  CompanyFacets,
  CompanyFilters,
  CompanySummary,
  Office,
  ProposeCompany,
  SaveOffice,
} from '../models/company';
import { Page } from '../models/page';
import { toParams } from './query-params';

/** Empresas: las lecturas son públicas y solo devuelven lo aprobado; proponer exige sesión. */
@Injectable({ providedIn: 'root' })
export class CompaniesApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/companies`;

  /** Listado paginado que se vuelve a pedir cada vez que cambian los filtros. */
  listResource(query: Signal<CompaniesQuery>) {
    return httpResource<Page<CompanySummary>>(() => ({ url: this.url, params: toParams(query()) }));
  }

  /** Conteos por opción de cada filtro del directorio. */
  facetsResource(filters: Signal<CompanyFilters>) {
    return httpResource<CompanyFacets>(() => ({ url: `${this.url}/facets`, params: toParams(filters()) }));
  }

  /** Empresa con sus locales y el resumen de sus reseñas; `undefined` no hace ninguna petición. */
  detailResource(id: Signal<number | undefined>) {
    return httpResource<CompanyDetail>(() => {
      const value = id();
      return value ? `${this.url}/${value}` : undefined;
    });
  }

  /** Propone una empresa con su primer local (POST /companies). Los dos quedan pendientes de aprobación. */
  propose(data: ProposeCompany) {
    return this.http.post<Company>(this.url, data);
  }

  /** Propone un local para una empresa aprobada (POST /companies/:id/offices). Queda pendiente. */
  proposeOffice(idEmpresa: number, data: SaveOffice) {
    return this.http.post<Office>(`${this.url}/${idEmpresa}/offices`, data);
  }
}
