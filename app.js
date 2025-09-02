import express from "express";
const app = express();
export default app;
import employeeRoutes from "#api/employees";

app.use(express.json());

// TODO: this file!

app.use("/employees", employeeRoutes);

app.use("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});
