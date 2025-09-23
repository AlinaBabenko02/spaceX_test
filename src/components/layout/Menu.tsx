import React, { useState } from "react";
import {
  IconButton,
  Menu as MUIMenu,
  MenuItem,
  ListSubheader,
  Divider,
} from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { useLocation, useNavigate } from "react-router";

export const Menu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    handleClose();
  };

  const isRouteOpen = (path: string) => location.pathname === path;

  return (
    <div>
      <IconButton
        aria-controls="menu"
        aria-haspopup="true"
        onClick={handleOpen}
      >
        <RocketLaunchIcon fontSize="large" sx={{ color: "white" }} />
      </IconButton>

      <MUIMenu
        id="menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => handleNavigate("/launches")}
          disabled={isRouteOpen("/launches")}
        >
          Launches
        </MenuItem>

        <Divider />

        <ListSubheader disableSticky sx={{ color: "#001E5C" }}>
          Charts
        </ListSubheader>
        <MenuItem
          onClick={() => handleNavigate("/charts/cost-per-launch")}
          disabled={isRouteOpen("/charts/cost-per-launch")}
        >
          Costs per launch
        </MenuItem>
        <MenuItem
          onClick={() => handleNavigate("/charts/success-per-rocket")}
          disabled={isRouteOpen("/charts/success-per-rocket")}
        >
          Success per rocket
        </MenuItem>
      </MUIMenu>
    </div>
  );
};
