import CircularProgress from "@mui/material/CircularProgress";

export const Loader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <CircularProgress size="100px" color="secondary" />
  </div>
);
