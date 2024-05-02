import { PiCoffeeBold } from "react-icons/pi";
import CountUp, { useCountUp } from 'react-countup';

const CoffeeCount = () => {  
    useCountUp({
    ref: 'counter',
    end: 768,
    enableScrollSpy: true,
    scrollSpyDelay: 1000,
  });

  return (
    <>
        <div className='cupCoffee ' >
            <div className='coffee container d-flex ' >
                <div className="coffeBag">
                    <span className='coffeeIcon' >
                        <PiCoffeeBold/>
                    </span>
                </div>
                <div className="coffeCount">
                    <p>
                        <CountUp end={478} enableScrollSpy />
                        <br />
                        <span id="counter" />
                    </p>
                    <h3>Cups of coffee</h3>
                </div>
            </div>
        </div>
    </>
  )
}

export default CoffeeCount
