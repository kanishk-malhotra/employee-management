const express = require("express");
const bodyParser = require("body-parser");
const employeeRoutes = require("./routes/employee.routes");

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/employees", employeeRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});