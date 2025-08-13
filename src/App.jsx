import { Route, Routes } from 'react-router-dom';
import './assets/style/main.css'
import HomePage from './Pages/HomePage/HomePage';
import ProjectsPage from './Pages/ProjectsPage/ProjectsPage';
import AboutPage from './Pages/AboutPage/AboutPage';
import NavBar from './widgets/NavBar/NavBar';

const App = () => {
  return (
    <>
    
        <NavBar/>
        <Routes>
          <Route path="/" element={<HomePage />} children={[]} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
    </>
  );
};

export default App;