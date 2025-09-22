import { useQuery } from "@apollo/client/react";
import { GET_LAUNCHES } from "../data/api/launches";
import { DataGrid, type GridRowSelectionModel } from "@mui/x-data-grid";
import { getDateFromUnix } from "../data/utils/date";
import { useState } from "react";
import Button from "@mui/material/Button";
import { CalculateEnergyModal } from "../components/calculate-energy-modal/CalculateEnergyModal";
import type { Launch } from "../data/types/launches";

export const LaunchesScreen = () => {
  const { loading, error, data } = useQuery(GET_LAUNCHES);

  const [showCheckboxes, setShowCheckboxes] = useState<boolean>(false);
  const toggleShowCheckboxes = () => {
    setShowCheckboxes(!showCheckboxes);
  };

  const [selectedLaunches, setSelectedLaunches] = useState<Launch[]>([]);
  const handleSelectLaunch = ({ ids }: GridRowSelectionModel) => {
    const selectedIDs = new Set(ids);
    const selectedRowData =
      data?.launches.filter((row) => selectedIDs.has(row.id.toString())) ?? [];
    setSelectedLaunches(selectedRowData);
  };

  const [openModal, setOpenModal] = useState(false);

  const paginationModel = { page: 0, pageSize: 8 };
  const columns = [
    { field: "mission_name", headerName: "Mission name", width: 250 },
    { field: "launch_date_unix", headerName: "Launch date", width: 250 },
    { field: "rocket", headerName: "Rocket name", width: 250 },
    { field: "launch_success", headerName: "Launch success", width: 250 },
  ];
  const rows =
    data?.launches?.map((launch) => ({
      id: launch.id,
      mission_name: launch.mission_name,
      launch_date_unix: getDateFromUnix(launch.launch_date_unix),
      rocket: launch.rocket.rocket_name,
      launch_success: launch.launch_success ? "yes" : "no",
    })) ?? [];

  if (error) return <p className="text-center">Error : {error.message}</p>;

  return (
    <div className="flex flex-col justify-between">
      <div className="flex gap-2 mb-8">
        <Button
          variant="contained"
          loading={loading}
          onClick={toggleShowCheckboxes}
        >
          {showCheckboxes ? "Hide checkboxes" : "Select launches"}
        </Button>
        {!!selectedLaunches.length && (
          <Button
            variant="contained"
            loading={loading}
            color="secondary"
            onClick={() => setOpenModal(true)}
          >
            Calculate estimated total energy
          </Button>
        )}
      </div>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[8]}
        loading={loading}
        checkboxSelection={showCheckboxes}
        sx={{ border: 0, display: "flex" }}
        onRowSelectionModelChange={handleSelectLaunch}
        disableRowSelectionOnClick
      />
      {openModal && (
        <CalculateEnergyModal
          onClose={() => setOpenModal(false)}
          selectedLaunches={selectedLaunches}
        />
      )}
    </div>
  );
};
