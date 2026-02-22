import axios from "axios";

const API = "http://localhost:5001/api/category";

export const createCategory = (token, form) => {
  return axios.post(API, form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listCategory = (token) => {
  return axios.get(API, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const removeCategory = (token, id) => {
  return axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
