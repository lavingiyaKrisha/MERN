const routes = require("express").Router();
const userController = require("../controller/userController");
const testMiddleware = require("../middleware/TestMiddleware");
const zodMiddleware = require("../middleware/ZodMiddleware");
const userValidationSchema = require("../validationSchema/userValidationSchema")
const UploadMiddleware = require("../middleware/UploadMiddleware");
// routes.get("/users",testMiddleware.validateMiddleware,userController.getUserAll)
routes.get("/users",userController.getUserAll)
routes.get("/users/:id",userController.getUserById)

// routes.post("/users",zodMiddleware.validationMiddleware(userValidationSchema.userValidationSchema),userController.addUser)
// routes.post("/users",UploadMiddleware.upload.single("profilePic"),userController.addUser)
routes.post("/users",UploadMiddleware.upload.single("profilePic"),userController.addUser);

routes.delete("/users/:id",userController.deleteUser)
routes.put("/users/:id",userController.updateUser)
routes.put("/users/addHobby/:id",userController.addNewHobby)
routes.put("/users/removeHobby/:id",userController.removeeHobby)
routes.post("/login",userController.loginUser)

module.exports = routes;
