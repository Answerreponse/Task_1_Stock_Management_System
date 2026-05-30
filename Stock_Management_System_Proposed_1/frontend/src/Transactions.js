import React, { useEffect, useState } from "react";
import axios from "axios";

function Transactions() {

  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  const [formData, setFormData] = useState({
    productCode: "",
    warehouseCode: "",
    transactionDate: "",
    quantityMoved: "",
    transactionType: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTransactions();
    fetchProducts();
    fetchWarehouses();
  }, []);

  const fetchTransactions = async () => {
    const response = await axios.get(
      "http://localhost:5000/api/transactions"
    );

    setTransactions(response.data);
  };

  const fetchProducts = async () => {
    const response = await axios.get(
      "http://localhost:5000/api/products"
    );

    setProducts(response.data);
  };

  const fetchWarehouses = async () => {
    const response = await axios.get(
      "http://localhost:5000/api/warehouses"
    );

    setWarehouses(response.data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/transactions/${editingId}`,
        formData
      );

      alert("Transaction Updated");
    } else {
      await axios.post(
        "http://localhost:5000/api/transactions",
        formData
      );

      alert("Transaction Added");
    }

    fetchTransactions();

    setFormData({
      productCode: "",
      warehouseCode: "",
      transactionDate: "",
      quantityMoved: "",
      transactionType: "",
    });

    setEditingId(null);
  };

  const handleEdit = (transaction) => {
    setFormData(transaction);
    setEditingId(transaction.transactionId);
  };

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/transactions/${id}`
    );

    fetchTransactions();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="bg-white p-6 rounded-lg">

        <h1 className="text-2xl font-bold mb-6">
          Stock Transactions
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-4 mb-6"
        >

          <select
            name="productCode"
            className="border p-2"
            value={formData.productCode}
            onChange={handleChange}
          >
            <option value="">Select Product</option>

            {products.map((product) => (
              <option
                key={product.productCode}
                value={product.productCode}
              >
                {product.productCode}
              </option>
            ))}
          </select>

          <select
            name="warehouseCode"
            className="border p-2"
            value={formData.warehouseCode}
            onChange={handleChange}
          >
            <option value="">Select Warehouse</option>

            {warehouses.map((warehouse) => (
              <option
                key={warehouse.warehouseCode}
                value={warehouse.warehouseCode}
              >
                {warehouse.warehouseCode}
              </option>
            ))}
          </select>

          <input
            type="date"
            name="transactionDate"
            className="border p-2"
            value={formData.transactionDate}
            onChange={handleChange}
          />

          <input
            type="number"
            name="quantityMoved"
            placeholder="Quantity Moved"
            className="border p-2"
            value={formData.quantityMoved}
            onChange={handleChange}
          />

          <input
            type="text"
            name="transactionType"
            placeholder="Transaction Type"
            className="border p-2"
            value={formData.transactionType}
            onChange={handleChange}
          />

          <button className="bg-blue-500 text-white p-2 rounded">
            {editingId ? "Update" : "Save"}
          </button>

        </form>


        <table className="bg-white p-6 rounded-lg w-full border">

          <thead className="bg-gray-600 text-white">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Product</th>
              <th className="p-2">Warehouse</th>
              <th className="p-2">Date</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Type</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.transactionId} className="text-center border-b">

                <td className="p-2">
                  {transaction.transactionId}
                </td>

                <td className="p-2">
                  {transaction.productCode}
                </td>

                <td className="p-2">
                  {transaction.warehouseCode}
                </td>

                <td className="p-2">
                  {transaction.transactionDate}
                </td>

                <td className="p-2">
                  {transaction.quantityMoved}
                </td>

                <td className="p-2">
                  {transaction.transactionType}
                </td>

                <td className="p-2 space-x-2">

                  <button
                    onClick={() => handleEdit(transaction)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(transaction.transactionId)
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Transactions;