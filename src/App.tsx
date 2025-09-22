import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { LaunchesScreen } from "./screens/launches/Launches";
import { Layout } from "./components/layout/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/launches" element={<LaunchesScreen />} />
          <Route path="*" element={<Navigate to="/launches" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
