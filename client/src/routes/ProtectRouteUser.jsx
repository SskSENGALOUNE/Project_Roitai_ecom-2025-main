import React, { useEffect, useState } from "react";
import useEcomStore from "../store/ecom-store";
import { cerrentUser } from "../api/auth";
import { Navigate } from "react-router-dom";

const ProtectRouteUser = ({ element }) => {
  const [ok, setOk] = useState(false);
  const user = useEcomStore((state) => state.user);
  const token = useEcomStore((state) => state.token);

  useEffect(() => {
    if (user && token) {
      cerrentUser(token)
        .then(() => setOk(true))
        .catch(() => setOk(false));
    }
  }, [token, user]);
  return ok ? element : <Navigate to="/login" />;
};

export default ProtectRouteUser;
