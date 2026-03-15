import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import {
  Pokemon,
  PokemonListResponse,
  GENERATIONS,
  GenerationInfo,
} from '../models/pokemon.model';

const BASE = 'https://pokeapi.co/api/v2';

@Injectable({ providedIn: 'root' })
export class PokeApiService {
  private http = inject(HttpClient);

  /** Fetch a page of Pokémon for a given generation (or all if genId = 0). */
  getPokemonByGeneration(genId: number): Observable<Pokemon[]> {
    const gen = GENERATIONS.find((g) => g.id === genId);
    const [start, end] = gen ? gen.range : [1, 151];
    const ids = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    const requests = ids.map((id) => this.getPokemon(id));
    return forkJoin(requests);
  }

  getPokemon(idOrName: number | string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${BASE}/pokemon/${idOrName}`);
  }

  getPokemonList(limit = 151, offset = 0): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(
      `${BASE}/pokemon?limit=${limit}&offset=${offset}`
    );
  }

  /** Load all pokemon details for a given generation. Returns array sorted by id. */
  loadGeneration(gen: GenerationInfo): Observable<Pokemon[]> {
    const [start, end] = gen.range;
    const count = end - start + 1;
    return this.getPokemonList(count, start - 1).pipe(
      switchMap((list) => {
        const requests = list.results.map((p) =>
          this.http.get<Pokemon>(p.url).pipe(catchError(() => of(null)))
        );
        return forkJoin(requests);
      }),
      map((mons) =>
        (mons.filter(Boolean) as Pokemon[]).sort((a, b) => a.id - b.id)
      )
    );
  }
}
