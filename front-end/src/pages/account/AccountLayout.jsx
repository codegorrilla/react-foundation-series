import React from "react";
import AccountNavigation from "../../components/shared/AccountNavigation";
import { Outlet } from "react-router-dom";

const AccountLayout = () => {
  return (
    <div className="w-full mt-3 flex flex-row gap-4">
      <AccountNavigation />
      <div className="w-200 p-3 text-left">
        <Outlet />
      </div>
    </div>
  );
};

export default AccountLayout;
