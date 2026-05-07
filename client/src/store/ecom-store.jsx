import { create } from "zustand";
import axios from "axios";
import { persist, createJSONStorage } from "zustand/middleware";
import { listCategory } from "../api/Category";
import { listProduct, deleteProduct, updateProduct } from "../api/product";

const API = import.meta.env.VITE_API;

const ecomStore = (set) => ({
  user: null,
  token: null,
  categories: [],
  products: [],

  actionLogin: async (form) => {
    const res = await axios.post(API + "/login", form);
    set({
      user: res.data.payload,
      token: res.data.token,
    });
    return res;
  },

  getCategories: async (token) => {
    try {
      const res = await listCategory(token);
      set({ categories: res.data });
    } catch (err) {
      console.log(err);
    }
  },
  getProduct: async (token, count) => {
    try {
      const res = await listProduct(token, count);
      set({ products: res.data });
    } catch (err) {
      console.log(err);
    }
  },
  // ลบ set({ products: res.data }) ออก — แค่ทำงานเฉยๆ พอ
  // การ refresh list ให้ handleDelete/handleUpdate เรียก getProduct เอง

  deleteProduct: async (token, id) => {
    try {
      await deleteProduct(token, id);
    } catch (err) {
      console.log(err);
    }
  },

  updateProduct: async (token, id, form) => {
    try {
      const res = await updateProduct(token, id, form);
      return res;
    } catch (err) {
      console.log(err);
    }
  },
});

const userPersist = {
  name: "ecom-store",
  storage: createJSONStorage(() => localStorage),
};

const useEcomStore = create(persist(ecomStore, userPersist));

export default useEcomStore;
