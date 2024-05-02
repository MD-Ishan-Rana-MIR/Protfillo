import { FaShoppingBag } from "react-icons/fa";
import  { useCountUp } from 'react-countup';
const ProjectComplete = () => {
    useCountUp({
        ref: 'counter',
        end: 768,
        enableScrollSpy: true,
        scrollSpyDelay: 0,
      });
  return (
    <div className='projectComplete  ' >
        <div className='project container d-flex ' >
            <div className="projectBag">
                <span className='bag' >
                    <FaShoppingBag/>
                </span>
            </div>
            <div className="projectCount">
                <p>
                    < enableScrollSpy />
                    <br />
                    <span id="counter" />
                </p>
                <h3> Project Complete </h3>
            </div>
        </div>
    </div>
  )
}

export default ProjectComplete
