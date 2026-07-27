import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Modal from "../Model";
import Cart from "../screens/Cart";
import { useCart } from "./ContextReducer";

export default function Navbar() {
  let data = useCart();
  const [cartView, setCartView] = useState(false);

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/Login");
  };

  return (
    <div>
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{ backgroundColor: "black" }}
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand fs-1 fst-italic fw-bold"
            to="/"
            style={{ fontFamily: "'Baloo 2', sans-serif" }}
          >
            Foody.
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse "
            id="navbarNavAltMarkup"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            <div className="navbar-nav">
              <Link className="nav-link " aria-current="page" to="/">
                Home
              </Link>

              {localStorage.getItem("authToken") ? (
                <Link
                  className=" btn nav-link "
                  aria-current="page"
                  to="/MyOrder"
                 
                >
                  My Orders
                </Link>
              ) : (
                ""
              )}
            </div>
            {cartView ? (
              <Modal onClose={() => setCartView(false)}>
                <Cart />
              </Modal>
            ) : null}
            <div className="d-flex ms-auto mx-4">
              {!localStorage.getItem("authToken") ? (
                <div>
                  <Link
                    className="btn bg-white text-dark mx-1 ms-3"
                    to="/Login"
                  >
                    Login
                  </Link>
                  <Link
                    className="btn bg-white text-dark mx-1 ms-3"
                    to="/SignUp"
                  >
                    SignUp
                  </Link>
                </div>
              ) : (
                <div>
                  <div
                    className="btn bg-white text-dark mx-1 ms-3"
                    onClick={() => {
                      setCartView(true);
                    }}
                  >
                    mycart{" "}
                    {data.length > 0 && (
                      <Badge pill bg="danger">
                        {data.length}
                      </Badge>
                    )}
                  </div>
                  <div
                    className="btn bg-white text-dark mx-1 ms-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
