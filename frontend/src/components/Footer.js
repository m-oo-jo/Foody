import React from 'react'

export default function Footer() {
  return (
    <div>
       <footer className="bg-dark text-white text-center py-3 mt-5">
      <div className="container">
        <div className="mb-3">
          <a href="/" className="text-white mx-3 fs-4">
            <i className="bi bi-facebook"></i>
          </a>

          <a href="/" className="text-white mx-3 fs-4">
            <i className="bi bi-instagram"></i>
          </a>

          <a href="/" className="text-white mx-3 fs-4">
            <i className="bi bi-twitter-x"></i>
          </a>

          <a href="/" className="text-white mx-3 fs-4">
            <i className="bi bi-youtube"></i>
          </a>
        </div>

        <p className="mb-0">
          © {new Date().getFullYear()} Foody. All Rights Reserved.
        </p>
      </div>
    </footer>
    </div>
  )
}
