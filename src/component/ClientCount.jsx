import { ImManWoman } from "react-icons/im";
import CountUp, { useCountUp } from 'react-countup';
const ClientCount = () => {
    useCountUp({
      ref: 'counter',
      end: 768 ,
      enableScrollSpy: true,
      scrollSpyDelay: 0,
    });
  return (
    <div>
        <div className='happyClient ' >
            <div className='client container d-flex ' >
                <div className="clientBag">
                    <span className='clientIcon' >
                        <ImManWoman/>
                    </span>
                </div>
                <div className="clientCount">
                    <p>
                    <CountUp end={568} enableScrollSpy />
                        <br />
                        <span id="counter" />
                    </p>
                    <h3>  Happy Clients  </h3>
                </div>
            </div>
        </div>
    </div>
)
}

export default ClientCount
