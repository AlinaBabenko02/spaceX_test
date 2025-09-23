import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { LaunchesScreen } from "./screens/launches/Launches";
import { Layout } from "./components/layout/Layout";
import { CostPerLaunchScreen } from "./screens/charts/cost-per-launch/CostPerLaunch";
import { SuccessPerRocketDataScreen } from "./screens/charts/success-per-rocket/SuccessPerRocket";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="*" element={<Navigate to="/launches" replace />} />
          <Route path="/launches" element={<LaunchesScreen />} />
          <Route
            path="/charts/cost-per-launch"
            element={<CostPerLaunchScreen />}
          />
          <Route
            path="/charts/success-per-rocket"
            element={<SuccessPerRocketDataScreen />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
