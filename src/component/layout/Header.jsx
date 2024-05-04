import { Link } from 'react-router-dom'
import logo from "../../assets/images/skillLogo.png"
import { useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
const Header = () => {
  const [isToggle,setIsToggle] = useState(false);
  return (
    <div className='header  bg-success sticky-lg-top ' >
      <div className='menubar container ' >
        <div className="logo">
          <img className='logo' width={"40%"} src= {logo} alt='' />
        </div>
        <div className="menulist">
        <nav>
              <ul className= { isToggle ? "open" : "" } >
                <li>
                <Link to={"/"} > Home </Link>
                </li>
                <li>
                <Link to={"/about"} > About </Link>
                </li>
                <li>
                  <Link to={"/skill"} > Skills </Link>
                </li>
                <li>
                  <Link to={"/service"} > Services </Link>
                </li>
                <li>
                  <Link to={"/project"} > Projects </Link>
                </li>
                <li>
                  <Link to={"/blog"} > Blog </Link>
                </li>
                <li><Link to={"/contact"} > Contact </Link></li>
              </ul>
            </nav>

        </div>
        <div onClick={ () => setIsToggle(!isToggle) } className="toggle">
          {
            isToggle ? <button className='btn' > <RxCross2/>  </button> : <button className='btn' > <IoMenu/> </button>
          }
        </div>
      </div>
    </div>
  )
}

export default Header

