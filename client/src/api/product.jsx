import axios from "axios";

const API = "http://localhost:5001/api/product";

export const createProduct = (token, form) => {
  return axios.post(API, form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listProduct = (token, count = 20) => {
  return axios.get(`http://localhost:5001/api/products/${count}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const uploadFiles = (token, form) => {
  return axios.post(
    `http://localhost:5001/api/images`,
    {
      image: form,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const removeFiles = async (token, public_id) => {
  // code
  // console.log('form api frontent', form)
  return axios.post(
    "http://localhost:5001/api/removeimages",
    {
      public_id,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
