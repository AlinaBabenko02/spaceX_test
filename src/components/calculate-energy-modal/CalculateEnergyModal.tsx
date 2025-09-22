import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import { getEstimatedEnergyRockets } from "../../data/utils/energy";
import type { Launch } from "../../data/types/launches";

export interface CalculateEnergyModalProps {
  selectedLaunches: Launch[];
  onClose: (value: string) => void;
}

export const CalculateEnergyModal = ({
  selectedLaunches,
  onClose,
}: CalculateEnergyModalProps) => {
    
  const arrayOfMasses = selectedLaunches.map(
    (launch) => launch.rocket.rocket.mass.kg
  );
  const result = getEstimatedEnergyRockets(arrayOfMasses);

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>
        Estimated total energy usage for the selected launches
      </DialogTitle>
      <div className="text-center py-10 text-3xl font-bold text-purple-700">
        {result} Joules / kg
      </div>
    </Dialog>
  );
};
