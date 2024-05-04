import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import logo1 from "../assets/images/person_1.jpg"
import logo2 from "../assets/images/person_2.jpg"
import logo3 from "../assets/images/person_3.jpg"
import logo4 from "../assets/images/person_4.jpg"
const Review = () => {
        var settings = {
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 3,
            initialSlide: 0,
            autoplay: true,
            autoplaySpeed: 2000,
            cssEase: "linear",
            responsive: [
            {
                breakpoint: 1024,
                settings: {
                slidesToShow: 3,
                slidesToScroll: 3,
                infinite: true,
                dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                initialSlide: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1
                }
            }
            ]
        };
    return (
        <div className='review pt-5 pb-5 ' >
            <div className='reviewSection container'>
                <div className="reviewText">
                    <span className=' animated fadeInDown text-center d-block fs-4 fw-bold text-white text-uppercase mt-5 ' >Testimonies</span>
                    <h1 className=' animated fadeInLeft text-capitalize text-center fs-1 text-white mt-3 fw-bold ' >What client says about?</h1>
                    <p className=' animated fadeInUp text-white text-center fs-5 fw-bold ' >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                </div>
                <div className="slider-container">
                    <Slider className='mt-5' {...settings}>
                        <div className='review1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex  ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex  ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex  ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                        <div className='review1 mx-1 ' >
                            <h3 className=' p-3 text-warning fw-bold fs-5 ' >
                                Far far away, behind the word mountains, far from the countries 
                                Vokalia and Consonantia, there live the blind texts.
                            </h3>
                            <div className="reviewImg d-flex  ">
                                <div className="personImg">
                                    <img width="50%" style={{borderRadius:"50%", marginTop:"8px", marginLeft:"10px", marginBottom:"20px" }} src={logo1} alt="...." />
                                </div>
                                <div className="personText d-flex mt-2 ">
                                    <p>Roger Scott</p>
                                    <span>Marketing Manager</span>
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Review;
