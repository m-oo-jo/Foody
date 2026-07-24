import React from 'react'


export default function Card(props) {

let options=props.options;
let priceOptions=Object.keys(options);


  return (
    <div>
        <div>
        <div
          className="card mt-3"
          style={{ width: "18rem", maxHeight: "360px",backgroundColor:"#2b2b2b",color:"white" }}
        >
          <img
  src={props.imgSrc}
  className="card-img-top"
  alt="food"
  style={{ height: "250px", objectFit: "cover" }}
/>
          
          <div className="card-body">
            <h5 className="card-title">{props.foodName}</h5>
            {/* <p className="card-text">This is some important text</p> */}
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
              {priceOptions.map((data)=>{
                return <option key={data} value={data}>{data}</option>
              })}
            </select>

            <div className="d-inline h-100 fs-5">total price</div>
          </div>
        </div>
      </div>
    </div>
  )
}
