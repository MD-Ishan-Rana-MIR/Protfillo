import ClientCount from "./ClientCount"
import ProjectComplete from "./ProjectComplete"
import CoffeeCount from './CoffeeCount';
import YearsCount from "./YearsCount";

const Home = () => {
  return (
    <div className="projectComplete bg-danger-subtle pt-5 pb-5 " >
      <div className="projectData container " >
          <div className=" projectList d-flex ">
            <ProjectComplete/>
            <ClientCount/>
            <CoffeeCount/>
            <YearsCount/>
          </div>
        </div>
    </div>
  )
}

export default Home
