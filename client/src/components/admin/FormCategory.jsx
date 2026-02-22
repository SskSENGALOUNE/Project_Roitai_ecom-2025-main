import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import useEcomStore from "../../store/ecom-store";
import { createCategory, removeCategory } from "../../api/Category";

const FormCategory = () => {
  const token = useEcomStore((state) => state.token);
  const categories = useEcomStore((state) => state.categories);
  const getCategories = useEcomStore((state) => state.getCategories);

  const [name, setName] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (token) {
      getCategories(token);
    }
  }, [token, getCategories]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return toast.warning("Please fill data");

    try {
      const res = await createCategory(token, { name });
      toast.success(`Add Category ${res.data.name} success`);
      setName("");
      getCategories(token); // ✅ refresh ทันที
    } catch (err) {
      console.log(err);
      toast.error("Create category failed");
    }
  };

  const handleRemove = (id) => {
    setDeleteId(id);
    setIsOpen(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await removeCategory(token, deleteId);
      toast.success(`Delete ${res.data.name} success`);
      setIsOpen(false);
      setDeleteId(null);
      getCategories(token); // ✅ refresh ทันที
    } catch (err) {
      console.log(err);
      toast.error("Delete category failed");
    }
  };

  return (
    <div className="container mx-auto p-4 bg-white shadow-md">
      <h1 className="text-xl font-bold mb-4">Category Management</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <input
          className="border p-2 rounded flex-1"
          type="text"
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Category
        </button>
      </form>

      <hr />

      <ul className="mt-4 space-y-2">
        {categories.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center p-3 border rounded shadow-sm"
          >
            <span>{item.name}</span>
            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Modal (เหมือนเดิม ไม่ต้องแก้) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6"
          >
            <h2 className="text-lg font-semibold mb-2">Delete Category</h2>

            <p className="text-gray-600 mb-6 text-sm">
              Are you sure you want to delete{" "}
              <span className="font-semibold">
                “{categories.find((c) => c.id === deleteId)?.name}”
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3">
              <button onClick={() => setIsOpen(false)}>Cancel</button>
              <button onClick={confirmDelete} className="text-red-500">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormCategory;
