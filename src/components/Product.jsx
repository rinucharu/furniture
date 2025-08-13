import React from "react";
import "./product.css";

const product = () => {
  return (
    <div class="product-section py-5 bg-light">
      <div class="container">
        <div class="row">
          <div class="col-md-12 col-lg-3 mb-5 mb-lg-0">
            <h2 class="mb-4 section-title text-dark fw-bold">
              Crafted with excellent material.
            </h2>
            <p class="mb-4">
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.{" "}
            </p>
            <p>
              <a href="#" class="btn btn-dark px-5 py-3 rounded-pill text-light">
                Explore
              </a>
            </p>
          </div>

          <div class="col-12 col-md-4 col-lg-3 mb-5 mb-md-0">
            <a class="product-item" href="#">
              <img
                src="./src/assets/product-1.png"
                class="img-fluid product-thumbnail"
              />
              <h3 class="product-title">Nordic Chair</h3>
              <h5>
                <strong class="product-price">$59.00</strong>
              </h5>
            </a>
          </div>

          <div class="col-12 col-md-4 col-lg-3 mb-5 mb-md-0">
            <a class="product-item" href="cart.html">
              <img
                src="./src/assets/product-2.png"
                class="img-fluid product-thumbnail"
              />
              <h3 class="product-title">Kruzo Aero Chair</h3>
              <h5>
                <strong class="product-price">$78.00</strong>
              </h5>
            </a>
          </div>

          <div class="col-12 col-md-4 col-lg-3 mb-5 mb-md-0">
            <a class="product-item" href="cart.html">
              <img
                src="./src/assets/product-3.png"
                class="img-fluid product-thumbnail"
              />
              <h3 class="product-title">Ergonomic Chair</h3>
              <h5>
                <strong class="product-price">$49.00</strong>
              </h5>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default product;
