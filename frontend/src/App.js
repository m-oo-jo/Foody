import "./App.css";
import Home from "./screens/Home.js";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../node_modules/bootstrap-dark-5/dist/css/bootstrap-blackbox.min.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./screens/Login.js";
import SignUp from "./screens/SignUp.js";
import { CartProvider } from "./components/ContextReducer.js";
import MyOrder from "./screens/MyOrder"

function App() {
  return (
    <CartProvider>
      <Router>
        <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/Login" element={<Login />} />
            <Route exact path="/SignUp" element={<SignUp />} />
            <Route exact path="/MyOrder" element={<MyOrder />} />

          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
