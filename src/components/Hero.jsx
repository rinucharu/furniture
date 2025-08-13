import React from 'react'
import './hero.css'

const hero = () => {
  return (
    <div class="hero">
				<div class="container">
					<div class="row justify-content-between">
						<div class="col-lg-5 mt-5">
							<div class="intro-excerpt text-white">
								<h1 class="fs-1 fw-bold">Modern Interior <span class="d-block">Design Studio</span></h1>
								<p class="mb-4">Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.</p>
								<p><a href="" class="btn btn-warning me-2 px-5 py-3 rounded-pill">Shop Now</a><a href="#" class="btn btn-light  px-5 py-3 rounded-pill ">Explore</a></p>
							</div>
						</div>
						<div class="col-lg-7">
							<div class="hero-img-wrap">
								<img src="./src/assets/couch.png" class="img-fluid"/>
							</div>
						</div>
					</div>
				</div>
			</div>
  )
}

export default hero