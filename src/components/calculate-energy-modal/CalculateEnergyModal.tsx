import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";

export interface CalculateEnergyModalProps {
  open: boolean;
  selectedLaunches: any;
  onClose: (value: string) => void;
}

export const CalculateEnergyModal = ({
  open,
  selectedLaunches,
  onClose,
}: CalculateEnergyModalProps) => {
  const result = 7896;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        Estimated total energy usage for the selected launches
      </DialogTitle>
      <div className="text-center py-10 text-3xl font-bold text-purple-700">
        {result}
      </div>
    </Dialog>
  );
};
