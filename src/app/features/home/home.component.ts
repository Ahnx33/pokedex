import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden">

      <!-- Background decoration -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pokered-700/5 blur-3xl"></div>
        <!-- Giant faded pokeball -->
        <svg viewBox="0 0 400 400" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-[0.04]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="195" stroke="white" stroke-width="10"/>
          <line x1="5" y1="200" x2="395" y2="200" stroke="white" stroke-width="10"/>
          <circle cx="200" cy="200" r="50" fill="none" stroke="white" stroke-width="10"/>
          <circle cx="200" cy="200" r="25" fill="white"/>
        </svg>
      </div>

      <!-- Content -->
      <div class="relative text-center px-4 animate-fade-in">
        <p class="font-mono text-pokered-500 text-sm tracking-[0.3em] uppercase mb-4">Welcome to the</p>
        <h1 class="font-display text-[clamp(4rem,15vw,10rem)] leading-none tracking-widest text-white mb-6">
          POKÉDEX
        </h1>
        <p class="font-body text-neutral-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
          Explore all Pokémon across every generation. Filter by type, sort by stat, discover your favourites.
        </p>
        <a
          routerLink="/pokedex"
          class="inline-flex items-center gap-3 bg-pokered-700 hover:bg-pokered-600 text-white font-body font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-[0_0_32px_-4px_rgba(200,13,13,0.7)] hover:-translate-y-0.5 active:translate-y-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          Explore Pokémon
        </a>

        <!-- Stats strip -->
        <div class="mt-16 flex justify-center gap-12">
          <div *ngFor="let s of stats" class="text-center">
            <div class="font-display text-3xl text-pokered-500">{{ s.value }}</div>
            <div class="font-mono text-xs text-neutral-500 uppercase tracking-widest mt-1">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class HomeComponent {
  stats = [
    { value: '1025+', label: 'Pokémon' },
    { value: '18', label: 'Types' },
    { value: '9', label: 'Generations' },
  ];
}
