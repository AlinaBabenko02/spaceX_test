import { useQuery } from "@apollo/client/react";
import { GET_LAUNCHES } from "../data/api/launches";
import { DataGrid, type GridRowSelectionModel } from "@mui/x-data-grid";
import { getDateFromUnix } from "../data/utils/date";
import { useState } from "react";
import Button from "@mui/material/Button";

export const LaunchesListScreen = () => {
  const { loading, error, data } = useQuery(GET_LAUNCHES, {
    variables: {
      offset: 0,
    },
  });

  const [showCheckboxes, setShowCheckboxes] = useState<boolean>(false);
  const toggleShowCheckboxes = () => {
    setShowCheckboxes(!showCheckboxes);
  };
  const [selectedLaunches, setSelectedLaunches] = useState([]);
  const handleSelectLaunch = ({ ids }: GridRowSelectionModel) => {
    const selectedIDs = new Set(ids);
    const selectedRowData = rows.filter((row) =>
      selectedIDs.has(row.id.toString())
    );
    setSelectedLaunches(selectedRowData);
  };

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

  if (error) return <p>Error : {error.message}</p>;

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
          <Button variant="contained" loading={loading} color="secondary">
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
      />
    </div>
  );
};
