import { GiSpiderWeb } from "react-icons/gi";
import { MdSettingsApplications } from "react-icons/md";
const Service = () => {
    return (
        <div className="service p-5 " >
            <div className="serviceArea container ">
                <div className="seviceText text-center ">
                    <span className=" animated fadeInRight text-capitalize fs-5 fw-bold text-warning-emphasis pb-3 d-block " >I am grat at</span>
                    <h3 className=" fs-1 fw-bold animated fadeInLeft " >We do awesome services for our clients</h3>
                    <p className=" animated fadeInDown fs-5 text-warning-emphasis mt-3 " >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                </div>
                <div className="serviceList">
                    <div className="row">
                        <div className="col-md-4 col-sm-12  " style={{marginTop:"80px"}} >
                            <div className="webIcon">
                                <div className="iconbox">
                                    <GiSpiderWeb/>
                                </div>
                            </div>
                            <div className="webbox  animated fadeInLeft ">
                                <h6 className=" mt-5 fs-3 fw-medium mx-3   " >Web Design</h6>
                                <p className=" text-danger-emphasis fs-6 fw-medium mx-3 " >
                                A small river named <br /> Duden flows by their <br /> place and supplies.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4 col-sm-12" style={{marginTop:"80px",}} >
                            <div className="webIcon">
                                <div className="iconbox">
                                    <MdSettingsApplications/>
                                </div>
                            </div>
                            <div className="webbox  animated fadeInRight ">
                                <h6 className=" mt-5 fs-4 fw-medium mx-3   " >Web Application</h6>
                                <p className="text-warning-emphasis fs-6 fw-medium mx-3 " >
                                A small river named <br /> Duden flows by their <br /> place and supplies.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4 col-sm-12" style={{marginTop:"80px",}} >
                            <div className="webIcon">
                                <div className="iconbox">
                                    <GiSpiderWeb/>
                                </div>
                            </div>
                            <div className="webbox  animated fadeInRight ">
                                <h6 className=" mt-5 fs-4 fw-medium    " >Web Development</h6>
                                <p className="text-warning-emphasis fs-6 fw-medium mx-3 " >
                                A small river named <br /> Duden flows by their <br /> place and supplies.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Service;

