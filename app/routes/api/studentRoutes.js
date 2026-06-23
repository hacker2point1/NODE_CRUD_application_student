const express=require('express');
const StudentController = require('../../controller/studentController');
const studentController = require('../../controller/studentController');
const  validate  = require('../../middleware/validate');
const studentValidation = require('../../utils/employeeValidation');
const auth = require('../../middleware/studentAuth');
// const validate = require('../../middleware/validate');

const router=express.Router();

// router.post("/create/student",validate(studentValidation), StudentController.createStudent)
router.get("/students",auth, StudentController.getAllStudents)
router.get("/student/:id" ,auth, StudentController.getSingleStudent)
router.put("/update/student/:id" ,auth, StudentController.updateStudent)
router.delete("/delete/student/:id",studentController.deleteStudent)


//authentication


router.post("/register" , StudentController.register)
router.post("/login",studentController.login)








module.exports=router;  