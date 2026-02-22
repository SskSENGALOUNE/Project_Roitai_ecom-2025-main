import React, { useEffect, useState } from "react";
import useEcomStore from "../store/ecom-store";
import { cerrentAdmin } from "../api/auth";
import LoadingToDirect from "./LoadingToDirect";

const ProtectRouteAdmin = ({ element }) => {
  const [ok, setOk] = useState(false);
  const user = useEcomStore((state) => state.user);
  const token = useEcomStore((state) => state.token);

  useEffect(() => {
    if (user && token) {
      //send to back
      cerrentAdmin(token)
        .then(() => setOk(true))
        .catch(() => setOk(false));
    }
  }, [token, user]);
  return ok ? element : <LoadingToDirect />;
};

export default ProtectRouteAdmin;
