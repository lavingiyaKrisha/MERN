const routes = require('express').Router();
const uploadController = require("../controller/UploadController")

routes.post("/upload",uploadController.uploadFile)
module.exports = routes;