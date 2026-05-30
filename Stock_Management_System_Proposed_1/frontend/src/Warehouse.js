import React, { useState } from "react";
import axios from "axios";

function Warehouse() {

  const [formData, setFormData] = useState({
    warehouseCode: "",
    warehouseName: "",
    warehouseLocation: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/warehouses",
      formData
    );

    alert("Warehouse Added Successfully");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="mx-auto bg-white p-6 rounded-lg">

        <h1 className="text-2xl font-bold mb-6">
          Warehouse Form
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-4"
        >

          <input
            type="text"
            name="warehouseCode"
            placeholder="Warehouse Code"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="text"
            name="warehouseName"
            placeholder="Warehouse Name"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="text"
            name="warehouseLocation"
            placeholder="Warehouse Location"
            className="border p-2"
            onChange={handleChange}
          />

          <button className="bg-blue-500 text-white p-2 rounded">
            Save Warehouse
          </button>

        </form>
      </div>
    </div>
  );
}

export default Warehouse;