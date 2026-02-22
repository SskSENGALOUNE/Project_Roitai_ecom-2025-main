import React, { useState } from "react";
import Login from "./Login";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return toast.error("Confirm Password does not match!");
    }

    try {
      // ส่งเฉพาะ field ที่ backend ต้องการ
      const { email, password } = form;
      const res = await axios.post("http://localhost:5001/api/register", {
        email,
        password,
      });

      console.log("Response:", res.data);
      toast.success(res.data.message || "Register success!");
    } catch (err) {
      const errMsg = err.response?.data?.message || "Register failed!";
      toast.error(errMsg);
      console.log("Error:", err);
    }
  };

  return (
    <div>
      Register
      <form onSubmit={handleSubmit}>
        Email
        <input
          type="email"
          className="border"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        Password
        <input
          type="password"
          className="border"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        Confirm Password
        <input
          type="password"
          className="border"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-1 rounded-md"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
