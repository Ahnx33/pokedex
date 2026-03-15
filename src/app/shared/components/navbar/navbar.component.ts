import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-3 group">
          <div class="relative w-8 h-8">
            <!-- Pokéball icon -->
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 group-hover:rotate-180 transition-transform duration-500">
              <circle cx="16" cy="16" r="15" stroke="#cc1010" stroke-width="2" fill="none"/>
              <path d="M1 16 Q1 16 31 16" stroke="#cc1010" stroke-width="2"/>
              <path d="M1 16 A15 15 0 0 1 31 16" fill="#cc1010" opacity="0.15"/>
              <circle cx="16" cy="16" r="4" fill="none" stroke="#cc1010" stroke-width="2"/>
              <circle cx="16" cy="16" r="2" fill="#cc1010"/>
            </svg>
          </div>
          <span class="font-display text-2xl tracking-widest text-white">POKÉDEX</span>
        </a>

        <!-- Nav links -->
        <div class="flex items-center gap-1">
          <a
            routerLink="/"
            routerLinkActive="text-white border-b-2 border-pokered-600"
            [routerLinkActiveOptions]="{ exact: true }"
            class="px-4 py-2 text-sm font-body font-medium text-neutral-400 hover:text-white transition-colors border-b-2 border-transparent">
            Home
          </a>
          <a
            routerLink="/pokedex"
            routerLinkActive="text-white border-b-2 border-pokered-600"
            class="px-4 py-2 text-sm font-body font-medium text-neutral-400 hover:text-white transition-colors border-b-2 border-transparent">
            Pokédex
          </a>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {}
