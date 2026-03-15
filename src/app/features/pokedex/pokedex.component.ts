import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokeApiService } from '../../core/services/poke-api.service';
import { Pokemon, GENERATIONS, SortKey } from '../../core/models/pokemon.model';
import { PokemonCardComponent } from './components/pokemon-card/pokemon-card.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [CommonModule, PokemonCardComponent, FilterBarComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      <!-- Page header -->
      <div class="mb-8">
        <p class="font-mono text-pokered-500 text-xs tracking-[0.3em] uppercase mb-1">Explore</p>
        <h1 class="font-display text-5xl tracking-widest text-white">POKÉDEX</h1>
      </div>

      <!-- Filters -->
      <div class="mb-8">
        <app-filter-bar
          (searchChange)="onSearch($event)"
          (genChange)="onGenChange($event)"
          (typeChange)="onTypeChange($event)"
          (sortChange)="onSortChange($event)"
        />
      </div>

      <!-- Loading -->
      <div *ngIf="loading()" class="flex flex-col items-center justify-center py-32 gap-6">
        <div class="relative w-16 h-16">
          <svg viewBox="0 0 64 64" fill="none" class="w-16 h-16 animate-spin-slow">
            <circle cx="32" cy="32" r="30" stroke="#cc1010" stroke-width="4"/>
            <path d="M2 32 Q2 32 62 32" stroke="#cc1010" stroke-width="4"/>
            <path d="M2 32 A30 30 0 0 1 62 32" fill="#cc1010" opacity="0.1"/>
            <circle cx="32" cy="32" r="8" fill="none" stroke="#cc1010" stroke-width="4"/>
            <circle cx="32" cy="32" r="3" fill="#cc1010"/>
          </svg>
        </div>
        <p class="font-mono text-neutral-500 text-sm tracking-widest uppercase animate-pulse">Loading Pokémon…</p>
      </div>

      <!-- Error -->
      <div *ngIf="error() && !loading()" class="flex flex-col items-center justify-center py-24 gap-4">
        <svg class="w-12 h-12 text-pokered-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>
        </svg>
        <p class="font-body text-neutral-400">Failed to load Pokémon. Check your connection.</p>
        <button (click)="reload()" class="filter-chip filter-chip-active px-5 py-2 text-sm">Retry</button>
      </div>

      <!-- Results count -->
      <div *ngIf="!loading() && !error()" class="flex items-center justify-between mb-4">
        <p class="font-mono text-xs text-neutral-500">
          <span class="text-white font-medium">{{ filtered().length }}</span> Pokémon
        </p>
      </div>

      <!-- Grid -->
      <div
        *ngIf="!loading() && !error()"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        <app-pokemon-card
          *ngFor="let p of filtered(); trackBy: trackById; let i = index"
          [pokemon]="p"
          [index]="i">
        </app-pokemon-card>
      </div>

      <!-- Empty state -->
      <div *ngIf="!loading() && !error() && filtered().length === 0" class="flex flex-col items-center justify-center py-24 gap-3">
        <svg class="w-12 h-12 text-neutral-700" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <p class="font-body text-neutral-500">No Pokémon match your filters.</p>
      </div>
    </div>
  `,
})
export class PokedexComponent implements OnInit {
  private api = inject(PokeApiService);

  allPokemon = signal<Pokemon[]>([]);
  loading    = signal(false);
  error      = signal(false);

  private searchQuery = signal('');
  private activeType  = signal('');
  private sortKey     = signal<SortKey>('id');
  private sortDir     = signal<'asc' | 'desc'>('asc');
  private activeGen   = signal(1);

  filtered = computed(() => {
    let list = [...this.allPokemon()];

    const q = this.searchQuery().toLowerCase().trim();
    if (q) {
      list = list.filter(
        (p) => p.name.includes(q) || String(p.id).includes(q)
      );
    }

    const type = this.activeType();
    if (type) {
      list = list.filter((p) => p.types.some((t) => t.type.name === type));
    }

    const key = this.sortKey();
    const dir = this.sortDir() === 'asc' ? 1 : -1;

    list.sort((a, b) => {
      if (key === 'name') return dir * a.name.localeCompare(b.name);
      return dir * ((a[key] ?? 0) - (b[key] ?? 0));
    });

    return list;
  });

  ngOnInit(): void {
    this.loadGen(1);
  }

  private loadGen(genId: number): void {
    const gen = GENERATIONS.find((g) => g.id === genId);
    if (!gen) return;

    this.loading.set(true);
    this.error.set(false);
    this.allPokemon.set([]);

    this.api.loadGeneration(gen).subscribe({
      next: (mons) => {
        this.allPokemon.set(mons);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  onSearch(q: string)   { this.searchQuery.set(q); }
  onTypeChange(t: string) { this.activeType.set(t); }
  onSortChange({ key, dir }: { key: SortKey; dir: 'asc' | 'desc' }) {
    this.sortKey.set(key);
    this.sortDir.set(dir);
  }
  onGenChange(id: number) {
    this.activeGen.set(id);
    if (id === 0) {
      // load all: gen 1 only for perf unless user explicitly wants all
      this.loadGenAll();
    } else {
      this.loadGen(id);
    }
  }

  private loadGenAll(): void {
    // Load gen 1 + 2 as "all" demo — loading all 1025 would be very slow
    // You can extend this to load all gens if desired
    this.loading.set(true);
    this.error.set(false);
    this.allPokemon.set([]);

    const gen1 = GENERATIONS.find((g) => g.id === 1)!;
    const gen2 = GENERATIONS.find((g) => g.id === 2)!;

    import('rxjs').then(({ forkJoin }) => {
      forkJoin([
        this.api.loadGeneration(gen1),
        this.api.loadGeneration(gen2),
      ]).subscribe({
        next: ([a, b]) => {
          this.allPokemon.set([...a, ...b]);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        },
      });
    });
  }

  reload(): void {
    this.loadGen(this.activeGen());
  }

  trackById(_: number, p: Pokemon): number {
    return p.id;
  }
}
