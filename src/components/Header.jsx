import React from 'react'
import './header.css'

const Header = () => {
  return (

     
        <nav class="navbar navbar-expand-lg">
  <div class="container text-white">
    <a class="navbar-brand fs-2 fw-bold text-white" href="#">Furni .</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto ms-auto mb-2 mb-lg-0 p-3 text-white" >
        <li class="nav-item ms-3">
          <a class="nav-link fs-5  text-white"href="#">Home</a>
        </li>
         <li class="nav-item ms-3">
          <a class="nav-link fs-5  text-white"href="#">Shop</a>
        </li>
         <li class="nav-item ms-3">
          <a class="nav-link fs-5  text-white"href="#">About Us</a>
        </li>
         <li class="nav-item ms-3">
          <a class="nav-link fs-5  text-white"href="#">Blog</a>
        </li>
         <li class="nav-item ms-3">
          <a class="nav-link fs-5  text-white"href="#">Service</a>
        </li>
         <li class="nav-item ms-3">
          <a class="nav-link fs-5 text-white"href="#">Contact Us</a>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
     
  )
}

export default Header