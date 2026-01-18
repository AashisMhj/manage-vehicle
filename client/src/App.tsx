import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home";
import TelemetryPage from "./pages/TelemetryPage";

function App() {
  return <div style={{padding: '40px'}}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id/telemetry" element={<TelemetryPage />} />
      </Routes>
  </div>;
}

export default App;
