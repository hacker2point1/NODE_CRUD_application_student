const express=require('express');
const StudentController = require('../../controller/studentController');
const studentController = require('../../controller/studentController');
const  validate  = require('../../middleware/validate');
const userValidation = require('../../utils/userValidation');
const useController = require('../../controller/useController');
// const validate = require('../../middleware/validate');

const router=express.Router();


router.post("/create/user",validate(userValidation), useController.createUser)










module.exports=router;  