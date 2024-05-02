import { CiCalendarDate } from "react-icons/ci";
import CountUp, { useCountUp } from 'react-countup';
const YearsCount = () => {  
    useCountUp({
    ref: 'counter',
    end: 768,
    enableScrollSpy: true,
    scrollSpyDelay: 1000,
});

    return (
        <div>
            <div className='YearCount ' >
                <div className='year container d-flex ' >
                    <div className="yearBag">
                        <span className='cleanderIcon' >
                            <CiCalendarDate/>
                        </span>
                    </div>
                        <div className="yearCount">
                            <p>
                            <CountUp end={780} enableScrollSpy />
                            <br />
                            <span id="counter" />
                            </p>
                            <h3>Years experienced</h3>
                        </div>
                </div>
        </div>
        </div>
    );
};

export default YearsCount;