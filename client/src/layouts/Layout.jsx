import React from "react";
import { Outlet } from "react-router-dom";
import Mainnav from "../components/Mainnav";

const Layout = () => {
  return (
    <div>
      <Mainnav />
      <hr />
      <Outlet />
    </div>
  );
};

export default Layout;
