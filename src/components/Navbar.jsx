import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-3 py-1 rounded hover:bg-white hover:text-orange-500 transition ${
      location.pathname === path ? "bg-white text-orange-500" : ""
    }`;

  return (
    <nav className="bg-orange-500 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">My Blog</h1>
      <div className="flex space-x-4">
        <Link to="/" className={linkClass("/")}>
          Home
        </Link>
        <Link to="/create" className={linkClass("/create")}>
          Create Blog
        </Link>
      </div>
    </nav>
  );
}
