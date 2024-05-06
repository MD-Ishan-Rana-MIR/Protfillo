
import Slider from "react-slick";

import img1 from "../assets/images/ishan (1).png"
const ResponsiveData = () => {
        const settings = {
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1
        };
    return (
        <div className="slider-container p-5 " >
                <Slider {...settings}>
                    
                </Slider>
        </div>
    );
};

export default ResponsiveData;