import React, { useState, useEffect } from "react";
import useEcomStore from "../../store/ecom-store";
import { createProduct } from "../../api/product";
import { toast } from "react-toastify";
import UploadFile from "./UploadFile";

const initialState = {
  title: "",
  description: "",
  price: "",
  quantity: "",
  categoryId: "",
  images: [],
};

const FormProduct = () => {
  const token = useEcomStore((state) => state.token);
  const getCategories = useEcomStore((state) => state.getCategories);
  const categories = useEcomStore((state) => state.categories);
  const getProduct = useEcomStore((state) => state.getProduct);
  const products = useEcomStore((state) => state.products);
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const deleteProductStore = useEcomStore((state) => state.deleteProduct);
  const updateProductStore = useEcomStore((state) => state.updateProduct);
  useEffect(() => {
    if (token) {
      getCategories(token);
      getProduct(token, 20);
    }
  }, [token, getCategories, getProduct]);

  const handleOnChange = (e) => {
    console.log(e.target.name, e.target.value);
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteProductStore(token, id);
      toast.success("Product deleted successfully");
      getProduct(token, 20);
    } catch (err) {
      console.log(err);
      toast.error("Delete product failed");
    }
  };
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      price: item.price,
      quantity: item.quantity,
      categoryId: item.categoryId,
      images: item.images,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await updateProductStore(token, editId, form);
      toast.success("Product updated successfully");
      getProduct(token, 20);
      setEditId(null);
      setForm(initialState);
    } catch (err) {
      console.log(err);
      toast.error("Update product failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true); // ✅ เริ่มโหลด

      const res = await createProduct(token, form);
      toast.success(`Add ${res.data.title} Complete`);

      setForm(initialState);
      getProduct(token, 20);
    } catch (err) {
      console.log(err);
      toast.error("Create product failed");
    } finally {
      setLoading(false); // ✅ หยุดโหลด
    }
  };

  // ... โค้ดส่วนบนของคุณเหมือนเดิม ...

  return (
    <div className="container mx-auto p-4 bg-white shadow-md">
      <form onSubmit={handleSubmit} className="mb-10">
        <h1 className="text-2xl font-bold mb-4">Add Product</h1>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            className="border p-2 rounded"
            value={form.title}
            onChange={handleOnChange}
            placeholder="Title"
            name="title"
          />
          <input
            type="text"
            className="border p-2 rounded"
            value={form.description}
            onChange={handleOnChange}
            placeholder="Description"
            name="description"
          />
          <input
            type="number"
            className="border p-2 rounded"
            value={form.price}
            onChange={handleOnChange}
            placeholder="Price"
            name="price"
          />
          <input
            type="number"
            className="border p-2 rounded"
            value={form.quantity}
            onChange={handleOnChange}
            placeholder="Quantity"
            name="quantity"
          />
          <select
            name="categoryId"
            className="border p-2 rounded"
            onChange={handleOnChange}
            required
            value={form.categoryId}
          >
            <option value={""} disabled>
              Please Select Category
            </option>
            {categories.map((item, index) => (
              <option key={index} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <button
          disabled={loading}
          onClick={editId ? handleUpdate : handleSubmit}
          className="bg-blue-500 text-white px-4 mt-2 py-2 rounded disabled:bg-gray-400"
        >
          {loading ? "Saving..." : editId ? "Update Product" : "Add Product"}
        </button>

        <UploadFile form={form} setForm={setForm} />
      </form>

      <hr />

      {/* ส่วนตารางรายการสินค้า */}
      <div className="mt-8 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">Product List</h2>
        <table className="table-auto w-full border-collapse border border-gray-200 shadow-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">No.</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Description</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Quantity</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Sold</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {products && products.length > 0 ? (
              products.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition">
                  <td className="p-3 border text-center">{index + 1}</td>
                  <td className="p-3 border font-medium">{item.title}</td>
                  <td className="p-3 border text-gray-600">
                    {item.description}
                  </td>
                  <td className="p-3 border text-blue-600">
                    {item.price.toLocaleString()}
                  </td>
                  <td className="p-3 border text-center">{item.quantity}</td>
                  <td className="p-3 border">{item.category?.name || "N/A"}</td>
                  <td className="p-3 border text-center">{item.sold}</td>

                  <td className="p-3 border">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="bg-yellow-400 text-white px-2 py-1 rounded text-sm hover:bg-yellow-500"
                      >
                        แก้ไข
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                      >
                        ลบ
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FormProduct;
