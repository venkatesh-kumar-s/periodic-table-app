import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ElementDetail from "./pages/ElementDetail";
import "./App.css";
import ChemistrySidebar from "./components/SideBar";

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/element/:atomicNumber" element={<ElementDetail />} />
      </Routes>
    </div>
  );
}

export default App;
