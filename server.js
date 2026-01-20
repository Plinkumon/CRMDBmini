require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./app/Routes/auth.routes");
const custRoutes = require("./app/Routes/customer.routes");
const caseRoutes = require("./app/Routes/case.routes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/customers", custRoutes);
app.use("/api/cases", caseRoutes);

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});