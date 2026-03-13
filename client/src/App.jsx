// client/src/App.jsx
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import PortfolioUI from './components/PortofolioUI';
import ProjectDetail from './components/ProjectDetail';

function App() {
    // STATE: Think of this as a variable that updates the screen automatically when changed.
    const [projects, setProjects] = useState([]);
    const [status, setStatus] = useState('loading');

    // EFFECT: This runs ONCE when the website loads.

    // RENDER: This is the HTML that shows up on screen
    return (
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<PortfolioUI projects={projects} status={status} />}
          />
          <Route
            path="/project/:id"
            element={<ProjectDetail projects={projects} />}
          />
        </Routes>
      </BrowserRouter>
    );
}

export default App;