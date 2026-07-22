import React, { useEffect, useRef } from "react";
import * as bootstrap from "bootstrap";
import drink from "../assets/images/drink.jpg";
import burger from "../assets/images/burger.jpg";
import biriyani from "../assets/images/biriyani.jpg";
import ticka from "../assets/images/ticka.jpg";

export default function Carousal() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carouselInstance = new bootstrap.Carousel(carouselRef.current, {
      interval: 40000,
      pause: false,
      ride: "carousel",
      wrap: true,
    });

    return () => {
      carouselInstance.dispose();
    };
  }, []);

  return (
    <div>
      <div
        ref={carouselRef}
        id="carouselExampleFade"
        className="carousel slide carousel-fade position-relative"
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
              className="form-control me-2"
              type="search"
              placeholder="Search Food..."
              aria-label="Search"
              style={{ opacity: "0.7", filter: "brightness(50%)" }}
            />
            <button
              className="btn"
              type="submit"
              style={{
                color: "#040404",
                border: "2px solid #ffffff",
                backgroundColor: "#ffffff",
                opacity: 0.8,
                fontWeight: "bold",
              }}
            >
              Search
            </button>
          </form>
        </div>

        {/* Carousel Images */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src={burger}
              className="d-block w-100"
              style={{
                height: "600px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Burger"
            />
          </div>


          <div className="carousel-item">
            <img
              src={drink}
              className="d-block w-100"
              style={{
                height: "600px",
                objectFit: "cover",
                objectPosition: "bottom",
                filter: "brightness(60%)",
              }}
              alt="Drink"
            />
          </div>

          

          <div className="carousel-item">
            <img
              src={biriyani}
              className="d-block w-100"
              style={{
                height: "600px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Biriyani"
            />
          </div>

          <div className="carousel-item">
            <img
              src={ticka}
              className="d-block w-100"
              style={{
                height: "600px",
                objectFit: "cover",
                filter: "brightness(60%)",
              }}
              alt="Ticka"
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
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}