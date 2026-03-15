import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GENERATIONS, ALL_TYPES, SortKey } from '../../../../core/models/pokemon.model';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 space-y-5 backdrop-blur-sm">

      <!-- Search + Sort row -->
      <div class="flex flex-col sm:flex-row gap-3">
        <!-- Search -->
        <div class="relative flex-1">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search Pokémon..."
            [(ngModel)]="search"
            (ngModelChange)="searchChange.emit($event)"
            class="w-full bg-neutral-800 border border-neutral-700 text-white text-sm font-body rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-pokered-600 placeholder:text-neutral-600 transition-colors"
          />
        </div>

        <!-- Sort -->
        <div class="flex items-center gap-2">
          <span class="font-mono text-xs text-neutral-500 uppercase tracking-wider whitespace-nowrap">Sort by</span>
          <div class="flex gap-1">
            <button
              *ngFor="let s of sortOptions"
              (click)="setSort(s.key)"
              [class]="sortKey === s.key ? 'filter-chip filter-chip-active' : 'filter-chip filter-chip-inactive'">
              {{ s.label }}
            </button>
          </div>
          <button
            (click)="toggleDir()"
            class="filter-chip filter-chip-inactive px-2.5"
            [title]="sortDir === 'asc' ? 'Ascending' : 'Descending'">
            <svg class="w-3.5 h-3.5 transition-transform" [class.rotate-180]="sortDir === 'desc'" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12l7-7 7 7"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Generations -->
      <div>
        <p class="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-2">Generation</p>
        <div class="flex flex-wrap gap-1.5">
          <button
            (click)="toggleGen(0)"
            [class]="selectedGen === 0 ? 'filter-chip filter-chip-active' : 'filter-chip filter-chip-inactive'">
            All
          </button>
          <button
            *ngFor="let g of generations"
            (click)="toggleGen(g.id)"
            [class]="selectedGen === g.id ? 'filter-chip filter-chip-active' : 'filter-chip filter-chip-inactive'">
            {{ g.label }}
          </button>
        </div>
      </div>

      <!-- Types -->
      <div>
        <p class="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-2">Type</p>
        <div class="flex flex-wrap gap-1.5">
          <button
            (click)="toggleType('')"
            [class]="selectedType === '' ? 'filter-chip filter-chip-active' : 'filter-chip filter-chip-inactive'">
            All
          </button>
          <button
            *ngFor="let t of types"
            (click)="toggleType(t)"
            [class]="selectedType === t
              ? 'filter-chip border type-' + t + ' !bg-opacity-40'
              : 'filter-chip filter-chip-inactive'">
            {{ t }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class FilterBarComponent implements OnInit {
  @Output() searchChange   = new EventEmitter<string>();
  @Output() genChange      = new EventEmitter<number>();
  @Output() typeChange     = new EventEmitter<string>();
  @Output() sortChange     = new EventEmitter<{ key: SortKey; dir: 'asc' | 'desc' }>();

  generations = GENERATIONS;
  types       = ALL_TYPES;

  search      = '';
  selectedGen = 1;   // start with Gen I
  selectedType = '';
  sortKey: SortKey    = 'id';
  sortDir: 'asc' | 'desc' = 'asc';

  sortOptions: { key: SortKey; label: string }[] = [
    { key: 'id',              label: '#' },
    { key: 'name',            label: 'Name' },
    { key: 'base_experience', label: 'XP' },
  ];

  ngOnInit(): void {
    // emit defaults
    this.genChange.emit(this.selectedGen);
    this.sortChange.emit({ key: this.sortKey, dir: this.sortDir });
  }

  toggleGen(id: number): void {
    this.selectedGen = id;
    this.genChange.emit(id);
  }

  toggleType(t: string): void {
    this.selectedType = t;
    this.typeChange.emit(t);
  }

  setSort(key: SortKey): void {
    if (this.sortKey === key) {
      this.toggleDir();
    } else {
      this.sortKey = key;
      this.sortChange.emit({ key, dir: this.sortDir });
    }
  }

  toggleDir(): void {
    this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    this.sortChange.emit({ key: this.sortKey, dir: this.sortDir });
  }
}
