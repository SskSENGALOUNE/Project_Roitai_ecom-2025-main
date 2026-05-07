import axios from "axios";

const API = import.meta.env.VITE_API;

export const createProduct = (token, form) => {
  return axios.post(`${API}/product`, form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listProduct = (token, count = 20) => {
  return axios.get(`${API}/products/${count}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
export const getProduct = async (token , id ) =>{
  return axios.get(`${API}/product/${id}` , {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const updateProduct = async (token,id, form)=>{
  return axios.put(`${API}/product/${id}`, form,{
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const deleteProduct = async (token, id)=>{
  return axios.delete(`${API}/product/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const listProductBy = (token, sort, order, limit) => {
  return axios.post(
    `${API}/productby`,
    { sort, order, limit },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const searchFilters = (token, arg)=>{
  return axios.post(`${API}/filters`,arg ,{
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const uploadFiles = (token, form) => {
  return axios.post(
    `${API}/images`,
    { image: form },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const removeFiles = (token, public_id) => {
  return axios.delete(`${API}/removeimage`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data: { public_id }, // DELETE ส่ง body ผ่าน "data" ไม่ใช่ argument ที่ 2
  });
};