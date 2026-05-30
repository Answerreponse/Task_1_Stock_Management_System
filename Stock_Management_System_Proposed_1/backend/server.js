const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "SMS",
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Database Connected");
  }
});


// ================= AUTH =================

// SIGNUP
app.post("/api/signup", (req, res) => {
  const { username, password } = req.body;

  const sql =
    "INSERT INTO users(username,password) VALUES(?,?)";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    res.json({ message: "Signup Successful" });
  });
});


// LOGIN
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE username=? AND password=?";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    if (result.length > 0) {
      res.json({
        token: "simple-token",
        username: result[0].username,
      });
    } else {
      res.json({
        message: "Invalid Credentials",
      });
    }
  });
});


// ================= PRODUCTS =================

app.post("/api/products", (req, res) => {
  const {
    productCode,
    productName,
    category,
    quantityInStock,
    unitPrice,
    supplierName,
    dateReceived,
  } = req.body;

  const sql = `
    INSERT INTO Product
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      productCode,
      productName,
      category,
      quantityInStock,
      unitPrice,
      supplierName,
      dateReceived,
    ],
    (err, result) => {
      if (err) {
        return res.json({ message: "Error" });
      }

      res.json({
        message: "Product Added Successfully",
      });
    }
  );
});


app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM Product";

  db.query(sql, (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    res.json(result);
  });
});


// ================= WAREHOUSES =================

app.post("/api/warehouses", (req, res) => {
  const {
    warehouseCode,
    warehouseName,
    warehouseLocation,
  } = req.body;

  const sql = `
    INSERT INTO Warehouse
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [
      warehouseCode,
      warehouseName,
      warehouseLocation,
    ],
    (err, result) => {
      if (err) {
        return res.json({ message: "Error" });
      }

      res.json({
        message: "Warehouse Added Successfully",
      });
    }
  );
});


app.get("/api/warehouses", (req, res) => {
  const sql = "SELECT * FROM Warehouse";

  db.query(sql, (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    res.json(result);
  });
});


// ================= TRANSACTIONS =================

app.get("/api/transactions", (req, res) => {
  const sql = "SELECT * FROM StockTransaction";

  db.query(sql, (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    res.json(result);
  });
});


app.post("/api/transactions", (req, res) => {
  const {
    productCode,
    warehouseCode,
    transactionDate,
    quantityMoved,
    transactionType,
  } = req.body;

  const sql = `
    INSERT INTO StockTransaction
    (productCode, warehouseCode, transactionDate, quantityMoved, transactionType)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      productCode,
      warehouseCode,
      transactionDate,
      quantityMoved,
      transactionType,
    ],
    (err, result) => {
      if (err) {
        return res.json({ message: "Error" });
      }

      res.json({
        message: "Transaction Added",
      });
    }
  );
});


app.put("/api/transactions/:id", (req, res) => {
  const id = req.params.id;

  const {
    productCode,
    warehouseCode,
    transactionDate,
    quantityMoved,
    transactionType,
  } = req.body;

  const sql = `
    UPDATE StockTransaction
    SET productCode=?,
    warehouseCode=?,
    transactionDate=?,
    quantityMoved=?,
    transactionType=?
    WHERE transactionId=?
  `;

  db.query(
    sql,
    [
      productCode,
      warehouseCode,
      transactionDate,
      quantityMoved,
      transactionType,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.json({ message: "Error" });
      }

      res.json({
        message: "Updated Successfully",
      });
    }
  );
});


app.delete("/api/transactions/:id", (req, res) => {
  const id = req.params.id;

  const sql =
    "DELETE FROM StockTransaction WHERE transactionId=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.json({ message: "Error" });
    }

    res.json({
      message: "Deleted Successfully",
    });
  });
});


// ================= REPORT =================

app.get("/api/report", (req, res) => {

  const stockSql = "SELECT * FROM Product";

  // DAILY
  const dailySql = `
    SELECT *
    FROM StockTransaction
    WHERE DATE(transactionDate) = CURDATE()
  `;

  // WEEKLY
  const weeklySql = `
    SELECT *
    FROM StockTransaction
    WHERE YEARWEEK(DATE(transactionDate), 1)
    = YEARWEEK(CURDATE(), 1)
  `;

  // MONTHLY
  const monthlySql = `
    SELECT *
    FROM StockTransaction
    WHERE MONTH(DATE(transactionDate)) = MONTH(CURDATE())
    AND YEAR(DATE(transactionDate)) = YEAR(CURDATE())
  `;

  db.query(stockSql, (err, stockResult) => {

    db.query(dailySql, (err, dailyResult) => {

      db.query(weeklySql, (err, weeklyResult) => {

        db.query(monthlySql, (err, monthlyResult) => {

          res.json({
            stock: stockResult,

            daily: {
              count: dailyResult.length,
              records: dailyResult,
            },

            weekly: {
              count: weeklyResult.length,
              records: weeklyResult,
            },

            monthly: {
              count: monthlyResult.length,
              records: monthlyResult,
            },
          });

        });

      });

    });

  });

});
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});