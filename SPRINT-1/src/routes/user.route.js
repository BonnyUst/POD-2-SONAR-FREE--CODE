const express = require('express');
const router = express.Router();
const userController=require('../controller/user.controller')
const validate = require('../middleware/validate')
const authMiddleware = require('../middleware/authMiddleware');
const authValidator=require('../validation/authValidation')


router.post('/signup',
    authValidator.validateSignUp,
    validate,
    userController.createEmployee);

router.get("/profile",
    authMiddleware,
    userController.getCurrentProfile);



module.exports = router;




