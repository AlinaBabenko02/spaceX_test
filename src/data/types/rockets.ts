export interface Rocket {
  id: string;
  name: string;
  success_rate_pct: number;
  cost_per_launch: number;
  active: boolean;
  mass: {
    kg: number;
  };
}
