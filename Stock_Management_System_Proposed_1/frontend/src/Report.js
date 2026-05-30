import React, { useEffect, useState } from "react";
import axios from "axios";

function Report() {

  const [report, setReport] = useState({
    stock: [],
    daily: {},
    weekly: {},
    monthly: {},
  });

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    const response = await axios.get(
      "http://localhost:5000/api/report"
    );

    setReport(response.data);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="bg-white p-6 rounded-lg">

        <h1 className="text-3xl font-bold mb-6">
          Stock Reports
        </h1>


        <h2 className="text-2xl font-bold mb-4">
          Stock Availability
        </h2>

        <table className="w-full border mb-8">

          <thead className="bg-gray-500 text-white">
            <tr>
              <th className="p-2">Product Code</th>
              <th className="p-2">Product Name</th>
              <th className="p-2">Category</th>
              <th className="p-2">Quantity</th>
            </tr>
          </thead>

          <tbody>
            {report.stock.map((item) => (
              <tr key={item.productCode} className="text-center border-b">

                <td className="p-2">{item.productCode}</td>
                <td className="p-2">{item.productName}</td>
                <td className="p-2">{item.category}</td>
                <td className="p-2">{item.quantityInStock}</td>

              </tr>
            ))}
          </tbody>

        </table>


      </div>
    </div>
  );
}

export default Report;