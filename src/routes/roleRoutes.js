const router = require("express").Router()
const roleController = require("../controller/roleController")

router.get("/",roleController.getAllRole)
router.post("/",roleController.createRole)

module.exports = router