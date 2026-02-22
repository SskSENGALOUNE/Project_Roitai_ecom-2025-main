import axios from "axios";

export const cerrentUser = async (token) =>
  await axios.post(
    "http://localhost:5001/api/cerrent-user",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const cerrentAdmin = async (token) => {
  return await axios.post(
    "http://localhost:5001/api/cerrent-admin",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
