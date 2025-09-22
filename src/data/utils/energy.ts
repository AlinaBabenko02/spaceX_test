const fuelPerKg = 15;
const fuelEnergy = 1.35e7;

export const getEstimatedEnergyRocket = (mass: number) => {
  const fuelMass = fuelPerKg * mass;
  const energyJoules = fuelMass * fuelEnergy;
  return energyJoules;
};

export const getEstimatedEnergyRockets = (arrayOfMasses: number[]) => {
  let result = 0;
  arrayOfMasses.forEach((mass) => (result += getEstimatedEnergyRocket(mass)));
  return result;
};
