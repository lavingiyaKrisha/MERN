const routes = require("express").Router();
const employeeController = require("../controller/employeeController");
routes.post("/employees",employeeController.addEmployee)

module.exports = routes;