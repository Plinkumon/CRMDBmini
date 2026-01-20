const express = require("express");
const caseRouter = express.Router();
const caseController = require("../Controllers/case.controller");
const protect = require("../Middleware/auth.middleware");



caseRouter.post('/addCase',caseController.createCase)

caseRouter.get('/getCase', protect,caseController.getCase)
 
caseRouter.put('/updateCase/:id', protect, caseController.updateCaseById);
caseRouter.patch('/updateCase/:id', protect, caseController.patchCaseById);
caseRouter.delete('/deleteCase/:id', protect, caseController.deleteCaseById);

module.exports = caseRouter;