import './App.css';
import { Routes, Route } from "react-router-dom";
import JSPlugin from "./pages/JSPlugin";
import { Link } from "react-router-dom";
import Grid from "./pages/Grid";
import Modal from "./pages/Modal";
import Carousel from "./pages/Carousel";
import Form from "./pages/Form";
import DemoRB from "./pages/DemoRB";
import PropsState from "./pages/PropsState";

function App() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg bg-primary">
        <div className="navbar-nav flex-row gap-3">
          <Link className="nav-link" to="/">Grid</Link>
          <Link className="nav-link" to="/js-plugin">JS Plugin</Link>
          <Link className="nav-link" to="/modal">Modal</Link>
          <Link className="nav-link" to="/carousel">Carousel</Link>
          <Link className="nav-link" to="/form">Form</Link>
          <Link className="nav-link" to="/demo-rb">Demo RB</Link>
          <Link className="nav-link" to="/props-state">Props and State</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/js-plugin" element={<JSPlugin />} />
        <Route path="/" element={<Grid />} />
        <Route path="/modal" element={<Modal />} />
        <Route path="/carousel" element={<Carousel />} />
        <Route path="/form" element={<Form />} />
        <Route path="/demo-rb" element={<DemoRB />} />
        <Route path="/props-state" element={<PropsState />} />
      </Routes>
    </div>
  );
}

export default App;
