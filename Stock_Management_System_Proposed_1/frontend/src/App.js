import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import Product from "./Product";
import Warehouse from "./Warehouse";
import Transactions from "./Transactions";
import Report from "./Report";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [username, setUsername] = useState(
    localStorage.getItem("username")
  );

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    setToken(null);
    setUsername(null);
  };

  // PROTECTED ROUTE FUNCTION
  const PrivateRoute = ({ children }) => {
    return token ? children : <Navigate to="/" />;
  };

  return (
    <BrowserRouter>

      {/* NAVBAR */}
      {token && (
        <nav className="bg-blue-400 text-white px-8 py-2 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-blue-900">
            StockHub Ltd System
          </h1>

          <div className="space-x-6">
            <Link to="/home">Home</Link>

            <Link to="/products">
              Products
            </Link>

            <Link to="/warehouses">
              Warehouses
            </Link>

            <Link to="/transactions">
              Transactions
            </Link>

            <Link to="/reports">
              Reports
            </Link>
          </div>

          <div className="space-x-4">
            <span>{username}</span>

            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded"
            >
              Logout
            </button>
          </div>

        </nav>
      )}

      {/* ROUTES */}
      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            token ? (
              <Navigate to="/home" />
            ) : (
              <Login
                setToken={setToken}
                setUsername={setUsername}
              />
            )
          }
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* HOME */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Product />
            </PrivateRoute>
          }
        />

        {/* WAREHOUSES */}
        <Route
          path="/warehouses"
          element={
            <PrivateRoute>
              <Warehouse />
            </PrivateRoute>
          }
        />

        {/* TRANSACTIONS */}
        <Route
          path="/transactions"
          element={
            <PrivateRoute>
              <Transactions />
            </PrivateRoute>
          }
        />

        {/* REPORTS */}
        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <Report />
            </PrivateRoute>
          }
        />

      </Routes>
           {/* FOOTER */}
      {token && (
        <footer className="bg-gray-900 text-white text-center py-4">

          <p>
            © 2026 StockHub Ltd - Kigali, Rwanda
          </p>

          <p className="text-sm mt-1">
            Stock Management System
          </p>

        </footer>
      )}
    </BrowserRouter>
  );
}

export default App;