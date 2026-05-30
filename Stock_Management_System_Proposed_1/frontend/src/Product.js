import React, { useState } from "react";
import axios from "axios";

function Product() {

  const [formData, setFormData] = useState({
    productCode: "",
    productName: "",
    category: "",
    quantityInStock: "",
    unitPrice: "",
    supplierName: "",
    dateReceived: "",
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
      "http://localhost:5000/api/products",
      formData
    );

    alert("Product Added Successfully");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="mx-auto bg-white p-6 rounded-lg">

        <h1 className="text-2xl font-bold mb-6">
          Product Form
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-4"
        >

          <input
            type="text"
            name="productCode"
            placeholder="Product Code"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="text"
            name="productName"
            placeholder="Product Name"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="number"
            name="quantityInStock"
            placeholder="Quantity"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="number"
            name="unitPrice"
            placeholder="Unit Price"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="text"
            name="supplierName"
            placeholder="Supplier Name"
            className="border p-2"
            onChange={handleChange}
          />

          <input
            type="date"
            name="dateReceived"
            className="border p-2"
            onChange={handleChange}
          />

          <button className="bg-blue-500 text-white p-2 rounded">
            Save Product
          </button>

        </form>
      </div>
    </div>
  );
}

export default Product;