import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../../../../core/models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="poke-card group animate-slide-up" [style.animation-delay]="delay">

      <!-- Card header with number -->
      <div class="relative px-4 pt-5 pb-2 flex justify-between items-start">
        <span class="font-mono text-xs text-neutral-600">#{{ pokemon.id | number:'3.0-0' }}</span>
        <div class="flex gap-1 flex-wrap justify-end">
          <span
            *ngFor="let t of pokemon.types"
            class="type-badge"
            [ngClass]="'type-' + t.type.name">
            {{ t.type.name }}
          </span>
        </div>
      </div>

      <!-- Sprite -->
      <div class="relative flex justify-center px-4 py-2 h-36">
        <div class="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-10 transition-opacity">
          <svg viewBox="0 0 100 100" class="w-32 h-32" fill="none">
            <circle cx="50" cy="50" r="48" stroke="white" stroke-width="4"/>
            <line x1="2" y1="50" x2="98" y2="50" stroke="white" stroke-width="4"/>
            <circle cx="50" cy="50" r="13" fill="none" stroke="white" stroke-width="4"/>
          </svg>
        </div>
        <img
          [src]="artwork"
          [alt]="pokemon.name"
          class="h-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] group-hover:scale-110 transition-transform duration-300 relative z-10"
          loading="lazy"
          (error)="onImgError($event)"
        />
      </div>

      <!-- Name -->
      <div class="px-4 pb-3 text-center">
        <h3 class="font-display text-xl tracking-widest text-white capitalize">{{ pokemon.name }}</h3>
      </div>

      <!-- Stats mini bar -->
      <div class="px-4 pb-4 space-y-1">
        <div *ngFor="let stat of visibleStats" class="flex items-center gap-2">
          <span class="font-mono text-[10px] text-neutral-500 w-14 shrink-0 capitalize">
            {{ shortStat(stat.stat.name) }}
          </span>
          <div class="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-700"
              [style.width.%]="(stat.base_stat / 255) * 100"
              [ngClass]="statColor(stat.base_stat)">
            </div>
          </div>
          <span class="font-mono text-[10px] text-neutral-400 w-6 text-right shrink-0">{{ stat.base_stat }}</span>
        </div>
      </div>
    </div>
  `,
})
export class PokemonCardComponent {
  @Input() pokemon!: Pokemon;
  @Input() index = 0;

  get delay(): string {
    return `${(this.index % 20) * 30}ms`;
  }

  get artwork(): string {
    return (
      this.pokemon.sprites?.other?.['official-artwork']?.front_default ||
      this.pokemon.sprites?.front_default ||
      ''
    );
  }

  get visibleStats() {
    return this.pokemon.stats.slice(0, 4);
  }

  shortStat(name: string): string {
    const map: Record<string, string> = {
      hp: 'HP',
      attack: 'ATK',
      defense: 'DEF',
      'special-attack': 'SpATK',
      'special-defense': 'SpDEF',
      speed: 'SPD',
    };
    return map[name] ?? name;
  }

  statColor(val: number): string {
    if (val >= 100) return 'bg-pokered-500';
    if (val >= 70) return 'bg-amber-500';
    if (val >= 45) return 'bg-yellow-400';
    return 'bg-neutral-500';
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${this.pokemon.id}.png`;
  }
}
