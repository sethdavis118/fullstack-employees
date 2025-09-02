import express from "express";
const router = express.Router();
export default router;

import {
  createEmployee,
  deleteEmployee,
  getEmployee,
  getEmployees,
  updateEmployee,
} from "#db/queries/employees";

// TODO: this file!
//Try-catch all of these?
router.get("/", async (req, res) => {
  try {
    const response = await getEmployees();
    return res.send(response);
  } catch (error) {
    console.error(error);
  }
});

router.post("/", async (req, res) => {
  try {
    if (req.body === undefined) {
      return res.status(400).send("No body provided");
    }
    const { name, birthday, salary } = req.body;
    if ((name, birthday, salary === undefined)) {
      return res.status(400).send("Inorrect values provided");
    }
    const response = await createEmployee(name, birthday, salary);
    return res.status(201).send(response);
  } catch (error) {
    console.error(error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
      return res.status(400).send("Invalid id");
    }
    const response = await getEmployee(id);
    if (!response) {
      return res.status(404).send("No employee found by that id");
    }
    return res.send(response);
  } catch (error) {
    console.error(error);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
      return res.status(400).send("Invalid id");
    }
    const response = await deleteEmployee(id);
    if (!response) {
      return res.status(404).send("No employee found by that id");
    }
    return res.sendStatus(204);
  } catch (error) {
    console.error(error);
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (req.body === undefined) {
      return res.status(400).send("No data provided");
    }
    const { id } = req.params;
    if (!/^-?\d+(\.\d+)?$/.test(id) || id < 0) {
      return res.status(400).send("Invalid id");
    }
    const { name, birthday, salary } = req.body;
    if ((name, birthday, salary === undefined)) {
      return res.status(400).send("Improper data provided");
    }
    const response = await updateEmployee(id, name, birthday, salary);
    if (!response) {
      return res.status(404).send("No employee found by that id");
    }
    return res.send(response);
  } catch (error) {
    console.error(error);
  }
});
