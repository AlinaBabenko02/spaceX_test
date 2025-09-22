import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { LaunchesListScreen } from "./screens/LaunchesListScreen";
import { LaunchDetailsScreen } from "./screens/LaunchDetailsScreen";
import { Layout } from "./components/layout/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/launches" element={<LaunchesListScreen />} />
          <Route path="/launches/:id" element={<LaunchDetailsScreen />} />
          <Route path="*" element={<Navigate to="/launches" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
