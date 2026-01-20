const express = require("express");
const customerRouter = express.Router();
const customerController = require("../Controllers/customer.controller");
const protect = require("../Middleware/auth.middleware");



customerRouter.post('/addCustomer',protect,customerController.createCustomer)

customerRouter.get('/getCustomer', customerController.getCustomers)
 
customerRouter.put('/updateCustomer/:id', protect, customerController.updateCustomerById);

module.exports = customerRouter;