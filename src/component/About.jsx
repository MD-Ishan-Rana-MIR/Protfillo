import img1 from "../assets/images/ishan (1).png";
import { MdOutlineHeadsetMic } from "react-icons/md";
import { MdCardTravel } from "react-icons/md";
import { MdLocalMovies } from "react-icons/md";
import { MdOutlineSportsSoccer } from "react-icons/md";
const About = () => {
    return (
        <div className="hero"  >
            <div className=" pt-5 pb-5 container " >
                <div className="row responsive">
                    <div className="col-md-6">
                        <img className="img fadeInRightBig animated fadeInLeft "   src = {img1} alt="..." />
                    </div>
                    <div className="col-md-6">
                        <div className="information mt-5 ">
                            <p className="myIntro animated fadeInRight " >My Intro</p>
                            <div className="about">
                                <h2 className="aboutMe" style={{fontWeight:"800"}} >About Me</h2>
                                <p className="des animated fadeInLeft " >
                                    A small river named Duden flows by their place and supplies
                                    it with the necessary regelialia. It is a paradisematic
                                    country, in which roasted parts of sentences fly into your mouth.
                                </p>
                            </div>
                            <div className="personalData  animated fadeInLeft">
                                <p> Name : <span className="name"  >Ishan Rana</span> </p>
                                <p> Date of birth:  <span className="dateOfBirth" >Apirl 04,2004 </span> </p>
                                <p> Address:  <span className="address" > Birol, Dinajpur, Bangladesh </span> </p>
                                <p> Zip code: <span className="zipcode" > 5210 </span> </p>
                                <p> Email: <span className="userEmail" > ishanranacse@gmail.com </span> </p>
                                <p> Phone : <span className="userNumber" > 01751586238</span> </p>
                            </div>
                            <div className="row">
                                <div className=" responsive col-lg-3">
                                    <div className="musick d-flex ">
                                        <div className="musickIcon fadeInLeft ">
                                            <span  > < MdOutlineHeadsetMic/></span>
                                        </div>
                                        <span className="mx-5  " style={{paddingLeft:"30px", marginTop:"18px", position:"relative", fontWeight:"700" }} >Music</span>
                                    </div>

                                </div>
                                <div className=" responsive col-md-6 col-lg-3">
                                    <div className="musick d-flex ">
                                        <div className="musickIcon fadeInLeft ">
                                            <span  > < MdCardTravel/></span>
                                        </div>
                                        <span className="mx-5  " style={{paddingLeft:"30px", marginTop:"18px", position:"relative", fontWeight:"700" }} >Travel</span>
                                    </div>

                                </div>
                                <div className=" responsive col-lg-3 ">
                                    <div className="musick d-flex ">
                                        <div className="musickIcon fadeInLeft ">
                                            <span  > < MdLocalMovies/></span>
                                        </div>
                                        <span className="mx-5  " style={{paddingLeft:"30px", marginTop:"18px", position:"relative", fontWeight:"700" }} >Movie</span>
                                    </div>

                                </div>
                                <div className=" responsive col-lg-3 ">
                                    <div className="musick d-flex ">
                                        <div className="musickIcon fadeInLeft ">
                                            <span  > < MdOutlineSportsSoccer/></span>
                                        </div>
                                        <span className="mx-5  " style={{paddingLeft:"30px", marginTop:"18px", position:"relative", fontWeight:"700" }} >Sports</span>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
