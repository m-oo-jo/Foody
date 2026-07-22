import React from 'react'
import pizza from '../assets/images/pizza.jpg'

export default function Card() {
  return (
    <div>
        <div>
        <div
          className="card mt-3"
          style={{ width: "18rem", maxHeight: "360px",backgroundColor:"#2b2b2b",color:"white" }}
        >
          <img src={pizza} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">Card title</h5>
            <p className="card-text">This is some important text</p>
            <div className="container w-100"></div>
            <select className="m-2 h-100 rounded" style={{backgroundColor:"black",color:"white"}}>
              {Array.from(Array(6), (e, i) => {
                return (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                );
              })}
            </select>

            <select className="m-2 h-100  rounded" style={{backgroundColor:"black",color:"white"}}>
              <option value="quater">Quarter</option>
              <option value="half">Half</option>
              <option value="full">Full</option>
            </select>

            <div className="d-inline h-100 fs-5">total price</div>
          </div>
        </div>
      </div>
    </div>
  )
}
