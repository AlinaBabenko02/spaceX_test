import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { StarryBackground } from "./components/starry-background/StarryBackground";
import LaunchesListScreen from "./screens/LaunchesListScreen";
import LaunchDetailsScreen from "./screens/LaunchDetailsScreen";

function App() {
  return (
    <BrowserRouter>
      <StarryBackground />
      <Routes>
        <Route path="/launches" element={<LaunchesListScreen />} />
        <Route path="/launches/:id" element={<LaunchDetailsScreen />} />
        <Route path="*" element={<Navigate to="/launches" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
