import { BrowserRouter,Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ProjectPage from "./pages/ProjectPage"
import SkillPage from './pages/SkillPage';
import ServicePage from "./pages/ServicePage";
import ContackPage from "./pages/ContackPage";

const App = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element = { <HomePage/> } />
            <Route path="/about" element = {<AboutPage/>} />
            <Route path="/project" element = { <ProjectPage/> } />
            <Route path="/skill" element = { <SkillPage/> } />
            <Route path="/service" element = { <ServicePage/> } />
            <Route path="/contact" element = { <ContackPage/> } />
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
