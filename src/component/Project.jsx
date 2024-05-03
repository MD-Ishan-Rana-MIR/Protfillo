import img1 from "../assets/images/work-1.jpg";
import img2 from "../assets/images/work-2.jpg";
import img3 from "../assets/images/work-3.jpg";
import img4 from "../assets/images/work-4.jpg";
import img5 from "../assets/images/work-5.jpg";
import img6 from "../assets/images/work-6.jpg";
import img7 from "../assets/images/work-7.jpg";
import img8 from "../assets/images/work-8.jpg";

const Project = () => {
    return (
        <div className='projectSection' >
            <div className="project container pt-5 pb-5 ">
                <div className='projectText' >
                    <span className=' text-warning fw-bold fs-4 d-block text-center mt-3  text-uppercase animated fadeInLeft ' >Accomplishments</span>
                    <h1 className=' text-warning-emphasis fw-bold text-uppercase  text-center mt-3 animated fadeInRight  ' >Our Projects</h1>
                    <p className=' animated fadeInLeft text-info text-capitalize text-center fs-5 ' >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                </div>
                <div className="projectList">
                    <div className="row">
                        <div className="col-md-3 col-sm-12 ">
                            <div className="imgText1 animated fadeInLeft ">
                                <img width={"100%"} src={img1} alt="...." />
                                <h3 className=" text-center fs-3 text-white fw-bold d-block "  >Branding & <br/> Illustration Design</h3>
                                <p className=" text-center text-warning fw-bold fs-4 "  >Web Design</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-12 ">
                            <div className="imgText1 animated fadeInLeft ">
                                <img width={"100%"} src={img1} alt="...." />
                                <h3 className=" text-center fs-3 text-white fw-bold d-block "  >Branding & <br/> Illustration Design</h3>
                                <p className=" text-center text-warning fw-bold fs-4 "  >Web Design</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-12 ">
                            <div className="imgText1 animated fadeInRight ">
                                <img width={"100%"} src={img1} alt="...." />
                                <h3 className=" text-center fs-3 text-white fw-bold d-block "  >Branding & <br/> Illustration Design</h3>
                                <p className=" text-center text-warning fw-bold fs-4 "  >Web Design</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-12 ">
                            <div className="imgText1 animated fadeInRight ">
                                <img width={"100%"} src={img1} alt="...." />
                                <h3 className=" text-center fs-3 text-white fw-bold d-block "  >Branding & <br/> Illustration Design</h3>
                                <p className=" text-center text-warning fw-bold fs-4 "  >Web Design</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Project;