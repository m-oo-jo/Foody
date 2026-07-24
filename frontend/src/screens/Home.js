import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import Carousal from "../components/Carousal";

export default function Home() {
  const [search, setSearch] = useState("");
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);

  const loadData = async () => {
    let response = await fetch("http://localhost:5000/api/foodData", {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
    });

    response = await response.json();

    setFoodItem(response[0]);
    setFoodCat(response[1]);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div>
        <Carousal search={search} setSearch={setSearch} />
      </div>

      <div className="container">
        {foodCat.length !== 0
          ? foodCat.map((cat) => {
              return (
                <div key={cat._id}>
                  <div className="fs-4 m-3 " style={{fontFamily:"'Baloo 2', sans-serif",fontWeight:"bold"}}>
                    {cat.categoryName}
                  </div>

                  {/* <hr /> */}

                  <div className="row mb-3">
                    {foodItem.length !== 0
                      ? foodItem
                          .filter(
                            (item) =>
                              item.categoryName === cat.categoryName &&
                              item.name
                                .toLowerCase()
                                .includes(search.toLowerCase())
                          )
                          .map((filterItems) => {
                            
                            return (
                              <div
                                key={filterItems._id}
                                className="col-12 col-md-6 col-lg-3"
                              >
                                <Card
                                  foodName={filterItems.name}
                                  options={filterItems.options[0]}
                                  imgSrc={filterItems.image}
                                />
                              </div>
                            );
                          })
                      : <div>No such data found</div>}
                  </div>
                </div>
              );
            })
          : ""}
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}