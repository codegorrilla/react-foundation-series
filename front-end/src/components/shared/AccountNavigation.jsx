import React from "react";
import { NavLink } from "react-router-dom";

const AccountNavigation = () => {
  // Example auhtor name (replace with actual author state/session logic as needed)
  const authorName = "Samson Muji";

  const navActiveClass = ({ isActive }) => {
    return isActive ? "underline text-amber-600" : "no-underline text-white";
  };

  return (
    <aside className="w-50 p-3 bg-gray-600 rounded">
      <ul className="flex flex-col items-start gap-3 list-none text-white">
        <li>
          <NavLink to="/my-account" end className={navActiveClass}>
            Account information
          </NavLink>
        </li>
        <li>
          <NavLink
            to={`/my-account/posts/${authorName}`}
            className={navActiveClass}
          >
            Manage articles
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default AccountNavigation;
