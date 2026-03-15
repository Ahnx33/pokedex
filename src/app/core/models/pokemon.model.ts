export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonType {
  slot: number;
  type: { name: string; url: string };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: { name: string; url: string };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': { front_default: string };
    };
  };
  types: PokemonType[];
  stats: PokemonStat[];
}

export interface GenerationInfo {
  id: number;
  name: string;
  label: string;
  range: [number, number];
}

export const GENERATIONS: GenerationInfo[] = [
  { id: 1, name: 'generation-i',   label: 'Gen I',   range: [1, 151] },
  { id: 2, name: 'generation-ii',  label: 'Gen II',  range: [152, 251] },
  { id: 3, name: 'generation-iii', label: 'Gen III', range: [252, 386] },
  { id: 4, name: 'generation-iv',  label: 'Gen IV',  range: [387, 493] },
  { id: 5, name: 'generation-v',   label: 'Gen V',   range: [494, 649] },
  { id: 6, name: 'generation-vi',  label: 'Gen VI',  range: [650, 721] },
  { id: 7, name: 'generation-vii', label: 'Gen VII', range: [722, 809] },
  { id: 8, name: 'generation-viii',label: 'Gen VIII',range: [810, 905] },
  { id: 9, name: 'generation-ix',  label: 'Gen IX',  range: [906, 1025] },
];

export const ALL_TYPES = [
  'normal','fire','water','electric','grass','ice',
  'fighting','poison','ground','flying','psychic','bug',
  'rock','ghost','dragon','dark','steel','fairy',
];

export type SortKey = 'id' | 'name' | 'base_experience';
