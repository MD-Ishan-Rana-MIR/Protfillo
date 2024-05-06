import { FaLocationDot } from "react-icons/fa6";
import { BsFillTelephoneFill } from "react-icons/bs";
import { CiMail } from "react-icons/ci";
import { projectCreateApi } from "../apiRequest/projectApi";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
const Contack = () => {
    const [data,setData] = useState({
        name : "",
        email : "",
        subject : "",
        msg:""
    });

    const getUserValue = (name,value)=>{
        setData((preve)=>({
            ...preve,
            [name] : value
        }))
    }

    const {name,email,subject,msg} = data;
    const submitUserValue = async ()=>{
        if(name.length===0){
            toast.error("Name required");
        }else if(email.length===0){
            toast.error("Email required ");
        }else if(subject.length===0){
            toast.error("Subject required");
        }else if(msg.length===0){
            toast.error("msg rquired")
        }else{
            let res = await projectCreateApi(data);
            if(res){
                toast.success("Create successfully");
            }else{
                toast.error("something went worng")
            }
        }
    }
    return (
        <div className=" bg-white pt-5 pb-5  " >
            <div className="contackSection container ">
                <div className="cotackText">
                    <p className=" animated fadeInLeft  text-center text-uppercase fw-bold fs-5 text-warning-emphasis  " >Contact us</p>
                    <h1 className=" animated fadeInDown  text-center fw-bold fs-1  " >Have a Project?</h1>
                    <p className=" animated fadeInRight text-center fs-5 fw-medium text-black-50 mt-4 " >Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia</p>
                </div>
                <div className="contackBox mt-5 ">
                    <div className="inputBox">
                        <div className="row">
                        <div className="col-md-8 inputList p-5 col-12 ">
                            <div className="name d-flex ">
                                <input value={name} onChange={(e)=>{getUserValue("name",e.target.value)}}
                                type="text" style={{width:"50%"}} placeholder="Your Name" className="form-control animated fadeInLeft " />
                                <input value={email} onChange={(e)=>{getUserValue("email",e.target.value)}} 
                                style={{width:"50%"}} type="email" placeholder="Your Email" className="form-control mx-2 animated fadeInRight " />
                            </div>
                            <input type="text" value={subject} onChange={(e)=>{getUserValue("subject",e.target.value)}}
                            placeholder="Subject" className="form-control mt-3 animated fadeInDown " style={{width:"99%"}} />
                            <textarea value={msg} onChange={(e)=>{getUserValue("msg",e.target.value)}} className="form-control mt-3 animated fadeInRight  " cols="" rows="8" />
                            <button onClick={submitUserValue} className=" btn btn-outline-info text-warning-emphasis fw-medium p-2 mt-3 " >Send Message</button>
                        </div>
                        <div className="col-md-4 col-12 p-3 ">
                            <div className="address d-flex   ">
                                <div className="addressBox mt-2 animated fadeInLeft ">
                                    <span className=" d-block  position-absolute  addIcon " ><FaLocationDot/></span>
                                </div>
                                <div className="addressIcon animated fadeInRight " style={{marginLeft:"80px"}} >
                                    <span className=" fs-3 fw-medium d-block mt-1 "  > Address: </span>
                                    <p className="  text-black-50 fs-6 " >198 West 21th Street, Suite 721 New York NY 10016</p>
                                </div>
                            </div>
                            <div className="phone d-flex mt-2 " >
                                <div className="phoneBox animated fadeInLeft ">
                                    <span className=" d-block  position-absolute  addIcon " ><BsFillTelephoneFill/></span>
                                </div>
                                <div className="phoneText animated fadeInRight ">
                                    <span className=" fs-3 fw-medium d-block mt-1 "  > Phone: </span>
                                    <p className="  text-black-50 fs-6 " >01751586238</p>

                                </div>
                            </div>
                            <div className="phone d-flex mt-2 " >
                                <div className="phoneBox animated fadeInLeft ">
                                    <span className=" d-block  position-absolute  addIcon " ><CiMail/></span>
                                </div>
                                <div className="phoneText animated fadeInRight ">
                                    <span className=" fs-3 fw-medium d-block mt-1 "  > Email: </span>
                                    <p className="  text-black-50 fs-6 " >ishanranacse@gmail.com</p>
                                </div>
                            </div>
                            <div className="phone d-flex mt-2 " >
                                <div className="phoneBox animated fadeInLeft ">
                                    <span className=" d-block  position-absolute  addIcon " ><CiMail/></span>
                                </div>
                                <div className="phoneText animated fadeInRight ">
                                    <span className=" fs-3 fw-medium d-block mt-1 "  > Website: </span>
                                    <p className="  text-black-50 fs-6 " >ishan.com</p>
                                </div>
                            </div>
                        </div>

                    </div>
                    </div>
                </div>
            </div>
            <Toaster position="top-center" reverseOrder={false}/>
        </div>
    );
};

export default Contack;