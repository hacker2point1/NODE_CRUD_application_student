const express=require('express');
const StudentController = require('../../controller/studentController');
const studentController = require('../../controller/studentController');

const router=express.Router();


router.post("/create/student", StudentController.createStudent)
router.get("/students", StudentController.getAllStudents)
router.get("/student/:id" , StudentController.getSingleStudent)
router.put("/update/student/:id" , StudentController.updateStudent)
router.delete("/delete/student/:id",studentController.deleteStudent)




module.exports=router;  