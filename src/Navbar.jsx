import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import logo from './assets/logo_dark.png';
const Navbar = () => {
  return (
  //   <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
  //     <div className="container ">
  //       {/* Logo */}
  //       <a  href="/">
  //           <img src={logo} alt="Shopwise" />
          
  //       </a>

  //       {/* Toggler for mobile */}
  //       <button
  //         className="navbar-toggler "
  //         type="button"
  //         data-bs-toggle="collapse"
  //         data-bs-target="#navbarNav"
  //         aria-controls="navbarNav"
  //         aria-expanded="true"
  //         aria-label="Toggle navigation"
  //       >
  //         <span className="navbar-toggler-icon"></span>
  //       </button>

  //       {/* Navbar links */}
  // <div className="collapse navbar-collapse" id="navbarNav">
  //           <ul className="navbar-nav mx-auto align-items-center gap-lg-3">
  //             <li className="nav-item">
  //               <a className="nav-link active d-flex align-items-center" href="#">
  //                 HOME <i className="bi bi-chevron-down ms-1 small"></i>
  //               </a>
  //             </li>
  //             <li className="nav-item">
  //               <a className="nav-link d-flex align-items-center" href="#">
  //                 PAGES <i className="bi bi-chevron-down ms-1 small"></i>
  //               </a>
  //             </li>
  //             <li className="nav-item">
  //               <a className="nav-link d-flex align-items-center" href="#">
  //                 PRODUCTS <i className="bi bi-chevron-down ms-1 small"></i>
  //               </a>
  //             </li>
  //             <li className="nav-item">
  //               <a className="nav-link d-flex align-items-center" href="#">
  //                 BLOG <i className="bi bi-chevron-down ms-1 small"></i>
  //               </a>
  //             </li>
  //             <li className="nav-item">
  //               <a className="nav-link d-flex align-items-center" href="#">
  //                 SHOP <i className="bi bi-chevron-down ms-1 small"></i>
  //               </a>
  //             </li>
  //             <li className="nav-item">
  //               <a className="nav-link" href="#">
  //                 CONTACT US
  //               </a>
  //             </li>
  //           </ul>

  //         {/* Icons */}
  //         <div className="d-flex align-items-center">
  //           <div className="position-relative me-3" style={{ fontSize: "1.3rem", cursor: "pointer" }}>
  //             <i className="bi bi-search"></i>
  //           </div>
  //           <div className="position-relative" style={{ fontSize: "1.3rem", cursor: "pointer" }}>
  //             <i className="bi bi-cart3"></i>
  //             <span
  //               className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger"
  //               style={{ fontSize: "0.7rem" }}
  //             >
  //               2
  //             </span>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </nav>












   <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        {/* Logo */}
        <a href="/" className="navbar-brand">
          <img src={logo} alt="Shopwise" height="40" />
        </a>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler "
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div
          className="collapse navbar-collapse justify-content-lg-center"
          id="navbarNav"
        >
          <ul
            className="navbar-nav align-items-lg-center gap-lg-3 ms-lg-0 ms-auto"
            style={{
              textAlign: "right", // ✅ يخلي النص ناحية اليمين في الموبايل
            }}
          >
            <li className="nav-item">
              <a className="nav-link active d-flex align-items-center justify-content-lg-center justify-content-end" href="#">
                HOME <i className="bi bi-chevron-down ms-1 small"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link d-flex align-items-center justify-content-lg-center justify-content-end" href="#">
                PAGES <i className="bi bi-chevron-down ms-1 small"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link d-flex align-items-center justify-content-lg-center justify-content-end" href="#">
                PRODUCTS <i className="bi bi-chevron-down ms-1 small"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link d-flex align-items-center justify-content-lg-center justify-content-end" href="#">
                BLOG <i className="bi bi-chevron-down ms-1 small"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link d-flex align-items-center justify-content-lg-center justify-content-end" href="#">
                SHOP <i className="bi bi-chevron-down ms-1 small"></i>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link justify-content-lg-center justify-content-end" href="#">
                CONTACT US
              </a>
            </li>
          </ul>

          {/* Icons */}
          <div className="d-flex mt-3 mt-lg-0 ms-lg-5">
            <div
              className="position-relative me-3"
              style={{ fontSize: "1.3rem", cursor: "pointer" }}
            >
              <i className="bi bi-search"></i>
            </div>
            <div
              className="position-relative"
              style={{ fontSize: "1.3rem", cursor: "pointer" }}
            >
              <i className="bi bi-cart3"></i>
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger"
                style={{ fontSize: "0.7rem" }}
              >
                2
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>







   
  );
};

export default Navbar;
