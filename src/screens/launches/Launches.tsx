import { DataGrid } from "@mui/x-data-grid";
import Button from "@mui/material/Button";
import { CalculateEnergyModal } from "../../components/calculate-energy-modal/CalculateEnergyModal";
import { useLaunches } from "./useLaunches";

export const LaunchesScreen = () => {
  const { data, table, checkboxes, selectedLaunches, calculateEnergyModal } =
    useLaunches();

  if (data.error)
    return <p className="text-center">Error : {data.error.message}</p>;

  return (
    <div className="flex flex-col justify-between">
      <div className="flex gap-2 mb-8">
        <Button
          variant="contained"
          loading={data.loading}
          onClick={checkboxes.toggleShowCheckboxes}
        >
          {checkboxes.showCheckboxes ? "Hide checkboxes" : "Select launches"}
        </Button>
        {!!selectedLaunches.selectedLaunches.length && (
          <Button
            variant="contained"
            loading={data.loading}
            color="secondary"
            onClick={() => calculateEnergyModal.setOpenModal(true)}
          >
            Calculate estimated total energy
          </Button>
        )}
      </div>
      <DataGrid
        rows={table.rows}
        columns={table.columns}
        initialState={{
          pagination: { paginationModel: table.paginationModel },
        }}
        pageSizeOptions={[8]}
        loading={data.loading}
        checkboxSelection={checkboxes.showCheckboxes}
        sx={{ border: 0, display: "flex" }}
        onRowSelectionModelChange={selectedLaunches.handleSelectLaunch}
        disableRowSelectionOnClick
      />
      {calculateEnergyModal.openModal && (
        <CalculateEnergyModal
          onClose={() => calculateEnergyModal.setOpenModal(false)}
          selectedLaunches={selectedLaunches.selectedLaunches}
        />
      )}
    </div>
  );
};
