import React from "react";
import logo from "./assets/logo.png";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <div className="p-4">
    <div className="container-fluid">
      <div className="row align-items-center">

        {/* Logo */}
        <div className="col-md-4">
          <img src={logo} alt="logo" height={40} width={300} />
        </div>

        {/* Dropdown Menu */}
        <div className="col-md-4  text-center ">
          <div >
            <div>
            <ul className="d-flex list-unstyled gap-3 justify-content-center mt-3">
            <li>
             <Link className="text-decoration-none text-dark" to="/">HOME</Link>
            </li>
            <li>
              <Link  className="text-decoration-none text-dark" to="/shop">SHOP</Link>
              
            </li>
            <li
              // className="btn btn-light dropdown-toggle"
              // type="button"
              // data-bs-toggle="dropdown"
            >
              BLOG
            </li>
            <li
              // className="btn btn-light dropdown-toggle"
              // type="button"
              // data-bs-toggle="dropdown"
            >
              PAGES
            </li>
            <li
              // className="btn btn-light dropdown-toggle"
              // type="button"
              // data-bs-toggle="dropdown"
            >
              ELEMENT
            </li>

            {/* <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">HOME</a></li>
              <li><a className="dropdown-item" href="#">SHOP</a></li>
              
            </ul> */}
            </ul>
            </div>
          </div>
        </div>

        {/* Empty / Right Side */}
       <div className="col-md-4 d-flex gap-3 justify-content-end align-items-center">
      <Link to="/loginform">Login/Register</Link>
  <i className="fa-solid fa-magnifying-glass"></i>
  <i className="fa-regular fa-heart"></i>
  <i className="fa-solid fa-cart-shopping"></i>

</div>

      </div>
    </div>
    </div>
  );
}

export default Navbar;
