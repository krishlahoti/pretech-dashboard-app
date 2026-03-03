export type Screen = 'login' | 'menu' | 'dashboard';

export interface MachineStats {
  temp: number;
  pressure: number;
  flow: number;
}

export interface Autoclave {
  id: number;
  name: string;
  stats: MachineStats;
}

export interface FactoryLocation {
  id: string;
  name: string;
  description: string;
}
