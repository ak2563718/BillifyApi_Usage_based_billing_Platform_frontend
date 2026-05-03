import { useState } from "react";

export default function AddApi({ isOpen, onClose, onSubmit, name }) {
  const [formData, setFormData] = useState({
    baseUrl: "",
    endpoint: "",
    method: "GET",
    description: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData)
    onSubmit(formData);

    // reset form
    setFormData({
      baseUrl: "",
      endpoint: "",
      method: "",
      description: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      
      {/* Modal Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4 text-center">
          {name} New API
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Base URL */}
          <input
            type="text"
            name="baseUrl"
            placeholder="Base URL"
            value={formData.baseUrl}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Endpoint */}
          <input
            type="text"
            name="endpoint"
            placeholder="/endpoint"
            value={formData.endpoint}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Method */}
          <select
            name="method"
            value={formData.method}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            {name} API
          </button>
        </form>
      </div>
    </div>
  );
}