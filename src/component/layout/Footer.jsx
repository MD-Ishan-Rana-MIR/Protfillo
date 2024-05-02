import { Link } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-black" >
      <div className="footer container  ">
        <div className="row pt-5 pb-5 ">
          <div className="col-md-3" >
            <div className="about">
              <h3 className="text-light shadow-lg pb-4 " >Lets talk about</h3>
              <h5 className=" text-light shadow-lg " style={{fontSize:"16px",lineHeight:"30px"}} >Far far away, behind the word  mountains, far from the 
              countries Vokalia and  Consonantia, there live the blind texts.</h5>
              <button className="btn bg-dark-subtle mt-3 " >Learn more</button>
            </div>
          </div>
          <div className="col-md-3" >
            <div className="links" >
            <h3 className="text-light shadow-lg pb-4" style={{marginLeft:"29px"}} >Links</h3>
              <ul className={"footerNav  "} >
                <li ><Link to={"/"} >Home</Link></li>
                <li><Link to={"/"} >About</Link></li>
                <li><Link to={"/"} >Services</Link></li>
                <li><Link to={"/"} >Projects</Link></li>
                <li><Link to={"/"} >Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md-3" >
            <div className="services">
            <h3 className="text-light shadow-lg pb-4" style={{marginLeft:"29px"}} >Services</h3>
            <ul className={"footerNav  "} >
                <li ><Link to={"/"} >Web Design</Link></li>
                <li><Link to={"/"} >Web Development</Link></li>
                <li><Link to={"/"} >Business Strategy</Link></li>
                <li><Link to={"/"} >Data Analysis</Link></li>
                <li><Link to={"/"} >Graphic Design</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-md-3 col-sm-12 " > 
            <div className="question">
            <h3 className="text-light shadow-lg pb-4"  >Have a Question</h3>
            <span className="bookIcon" >
              <FaBookOpen/>
              <p className="userData" >203 Fake St. Mountain <br/> View, San Francisco, <br/> California, USA </p>
            </span>
            <div className="number d-flex ">
              <span><FaPhoneAlt /></span>
              <p className=" " style={{fontSize:"medium"}} >01751586238</p>

            </div>
            <div className="email d-flex ">
              {/* <span><MdOutlineMailOutline /></span> */}
              {/* <p className=" " style={{fontSize:"medium"}} >ishanranacse@gmail.com</p> */}
            </div>
            <div className="socialmedia">
              <span> <Link to={""} ><FaTwitter/></Link> </span>
              <Link className=" mx-1" to={""} ><FaFacebookF/></Link>
              <Link className=" mx-1" to={""} ><FaInstagramSquare/></Link>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
