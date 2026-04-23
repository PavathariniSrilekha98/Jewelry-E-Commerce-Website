import React from 'react';
import Myntra from '../image/Myntra.png';

function Navbar() {
  return (
    <nav className="container navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid px-4">
        <a className="navbar-brand" href="#">
          <img src={Myntra} alt="Myntra" width="50" height="50" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav me-auto ms-4 gap-5">
            <li className="nav-item">
              <a className="nav-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Contact us</a>
            </li>
         
          </ul>

          <div className="d-lg-flex">
            <button className="btn btn-primary ms-lg-auto">Order</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;