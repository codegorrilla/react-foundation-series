import React from "react";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  const navLinkClass = ({ isActive }) =>
    isActive ? "text-amber-900 underline" : "hover:text-amber-800";

  return (
    <nav className="w-full bg-amber-600 p-3 font-bold text-white flex justify-end items-center gap-10">
      <NavLink to="/" end className={navLinkClass}>
        Articles
      </NavLink>
      <NavLink to="/my-account" className={navLinkClass}>
        My account
      </NavLink>
      <NavLink to="/register" className={navLinkClass}>
        Become an author
      </NavLink>
    </nav>
  );
};

export default Navigation;
