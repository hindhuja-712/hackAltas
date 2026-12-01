
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import SubmitProject from './pages/SubmitProject.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Taxonomy from './pages/Taxonomy.jsx';
import AnalyzeRepo from './pages/Analyze.jsx';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/submit" element={<SubmitProject />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/taxonomy" element={<Taxonomy />} />
        <Route path="/analyze" element={<AnalyzeRepo />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
