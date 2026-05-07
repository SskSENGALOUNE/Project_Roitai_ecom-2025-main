import axios from "axios";

export const cerrentUser = async (token) =>
  await axios.post(
    import.meta.env.VITE_API + "/cerrent-user",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

export const cerrentAdmin = async (token) => {
  return await axios.post(
    import.meta.env.VITE_API + "/cerrent-admin",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
