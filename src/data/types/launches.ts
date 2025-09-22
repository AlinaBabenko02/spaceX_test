export interface Launch {
  id: string;
  launch_success: boolean;
  launch_date_unix: number;
  mission_name: string;
  rocket: {
    rocket_name: string;
    rocket: {
      active: boolean;
      mass: {
        kg: number;
      };
    };
  };
}
