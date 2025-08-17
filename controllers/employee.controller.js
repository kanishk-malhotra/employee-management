const db = require("../db");

// Get all employees
exports.getAllEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Add employee
exports.addEmployee = (req, res) => {
  const { name, role, salary } = req.body;
  db.query(
    "INSERT INTO employees (name, role, salary) VALUES (?, ?, ?)",
    [name, role, salary],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Employee added successfully", id: result.insertId });
    }
  );
};

// Update employee
exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { name, role, salary } = req.body;
  db.query(
    "UPDATE employees SET name=?, role=?, salary=? WHERE id=?",
    [name, role, salary, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Employee updated successfully" });
    }
  );
};

// Delete employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM employees WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Employee deleted successfully" });
  });
};