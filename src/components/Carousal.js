import React from "react";
import alfam from "../assets/images/alfam.jpg";
import burger from "../assets/images/burger.jpg";
import biriyani from "../assets/images/biriyani.jpg";

export default function Carousal() {
  return (
    <div>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade position-relative"
        data-bs-ride="carousel"
        style={{objectFit:"contain !important"}}
      >
        {/* Search Bar */}
        <div
          className="position-absolute start-50 translate-middle-x"
          style={{
            zIndex: 10,
            width: "70%",
            bottom: "40px",
            
            
          }}
        >
          <form className="d-flex">
            <input
              className="form-control me-2 "
              type="search"
              placeholder="Search Food..."
              aria-label="Search"
              style={{opacity:"0.7",filter:"brightness(50%)"}}
            />
            <button
  className="btn"
  type="submit"
  style={{
    color: "#ffffff",
    border: "2px solid #6F1D1B",
    backgroundColor: "#6F1D1B"
    
  }}
>
  Search
</button>
          </form>
        </div>

        {/* Carousel Images */}
        <div className="carousel-inner" id="carousel">
          <div className="carousel-item active">
            <img
              src={alfam}
              className="d-block w-100"
              style={{
                height: "500px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Alfam"
            />
          </div>

          <div className="carousel-item">
            <img
              src={burger}
              className="d-block w-100"
              style={{
                height: "500px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Burger"
            />
          </div>

          <div className="carousel-item">
            <img
              src={biriyani}
              className="d-block w-100"
              style={{
                height: "500px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Biriyani"
            />
          </div>
        </div>

        {/* Previous Button */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}