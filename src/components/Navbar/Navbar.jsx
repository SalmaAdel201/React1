import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
 <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top  ">
  <div className="container-fluid  ">
   <form className="d-flex" role="search">
        <span className=" text-warning fs-4" type="submit">عدسة</span>
      </form>
    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav  mb-2 mb-lg-0 d-flex justify-content-center align-items-center w-100">
       <li className="nav-item">
          <NavLink to="/" end className="nav-link active" >الرئيسية</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/blog" className="nav-link">المدونة</NavLink>
        </li> 
        <li className="nav-item">
          <NavLink to="/who-are-we" className="nav-link">من نحن</NavLink>
        </li>
      </ul>
    </div>
     <a className="btn btn-warning" href="#">ابدأ القراءة</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>
    </>
  )
}
