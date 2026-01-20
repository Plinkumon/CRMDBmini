const express = require("express");
const authRouter = express.Router();
const authController = require("../Controllers/auth.controller");
const authMidWare = require("../Middleware/auth.middleware")



authRouter.post('/signup',authController.register)

authRouter.get('/login', authController.login)
 

module.exports = authRouter;