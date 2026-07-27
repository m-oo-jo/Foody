import React, { useState,useEffect } from 'react'
import { useDispatchCart, useCart } from './ContextReducer';


export default function Card(props) {

let options=props.options;
let priceOptions=Object.keys(options);
let foodItems=props.foodItem;
let dispatch=useDispatchCart();
let data=useCart();

const [qty,setQty]=useState(1);
const[size,setSize]=useState(priceOptions[0]);

const handleAddToCart=async()=>{
//.......................................................change................................................................//
let food = null;
for (const item of data) {
  if (item.id === foodItems._id) {
    food = item;
    break;
  }
}

if (food) {
  // found in cart
  if (food.size === size) {
    await dispatch({ type: "UPDATE", id: foodItems._id, price: finalPrice, qty: qty ,img:foodItems.image});
  } else {
    await dispatch({ type: "ADD", id: foodItems._id, name: foodItems.name, price: finalPrice, qty: qty, size: size, img:foodItems.image });
  }
} else {
  // not in cart yet — add it
  await dispatch({ type: "ADD", id: foodItems._id, name: foodItems.name, price: finalPrice, qty: qty, size: size ,img:foodItems.image});
}
//............................................................................................................................//
         
}
let finalPrice=qty*parseInt(options[size]);

  return (
    <div>
        <div>
        <div
          className="card mt-3"
          style={{ width: "18rem",backgroundColor:"#2b2b2b",color:"white" }}
        >
          <img
  src={foodItems.image}
  className="card-img-top"
  alt="food"
  style={{ height: "220px", objectFit: "cover" }}
/>
          
          <div className="card-body">
            <h5 className="card-title">{foodItems.name}</h5>
            {/* <p className="card-text">This is some important text</p> */}
            <div className="container w-100"></div>
            <select className="m-2 h-100 rounded" style={{backgroundColor:"black",color:"white"}} onChange={(e)=>setQty(e.target.value)}>
              {Array.from(Array(6), (e, i) => {
                return (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                );
              })}
            </select>

            <select className="m-2 h-100  rounded" style={{backgroundColor:"black",color:"white"}} onChange={(e)=>setSize(e.target.value)}>
              {priceOptions.map((data)=>{
                return <option key={data} value={data}>{data}</option>
              })}
            </select>

            <div className="d-inline h-100 fs-5">₹{finalPrice}/-</div>

            <hr/>
            <button className={"btn rounded d-block mx-auto"} onClick={handleAddToCart} style={{border:"1px solid #6c757d",backgroundColor:"black",color:"white"}}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
