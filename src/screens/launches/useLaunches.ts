import { useQuery } from "@apollo/client/react";
import { GET_LAUNCHES } from "../../data/api/launches";
import { type GridRowSelectionModel } from "@mui/x-data-grid";
import { getDateFromUnix } from "../../data/utils/date";
import { useState } from "react";
import type { Launch } from "../../data/types/launches";

export const useLaunches = () => {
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

  return {
    data: {
      loading,
      error,
    },
    table: {
      rows,
      columns,
      paginationModel,
    },
    checkboxes: {
      showCheckboxes,
      toggleShowCheckboxes,
    },
    selectedLaunches: { selectedLaunches, handleSelectLaunch },
    calculateEnergyModal: {
      openModal,
      setOpenModal,
    },
  };
};
