import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "../components/shared/Navigation";

const Layout = () => {
  return (
    <>
      <Navigation />
      <main className="w-full flex justify-center items-center mt-3 p-2">
        <Outlet /> {/* child routes renders here */}
      </main>
    </>
  );
};

export default Layout;
