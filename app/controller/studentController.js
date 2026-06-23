const { json } = require("express");
const StudentModal = require("../models/student");
const Student = StudentModal;
const bcrypt = require("bcryptjs");
const StatusCode = require("../utils/statusCode");
const jwt = require('jsonwebtoken')


class StudentController {
  // async createStudent(req, res) {
  //   try {
  //     const { name, email, age, course, city, mobile,password } = req.body;
  //     const student = new Student({
  //       name,
  //       email,
  //       age,
  //       course,
  //       city,
  //       mobile,
  //       password
  //     });

  //     const data = await student.save();
  //     return res.status(StatusCode.CREATED).json({
  //       status: true,
  //       message: "Student created successfully",
  //     });
  //   } catch (error) {
  //     return res.status(StatusCode.SERVER_ERROR).json({
  //       status: false,
  //       message: "Can not create Student",
  //       error: error,
  //     });
  //   }
  // }

  async getAllStudents(req, res) {
    try {
      const students = await StudentModal.find();
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        total: students.length,
        message: "Students frtched succesfully",
        data: students,
      });
    } catch (error) {
      res.status(StatusCode.BAD_REQUEST).json({
        status: false,
        messgae: "Internal server errror",
        error: error,
      });
    }
  }

  async getSingleStudent(req, res) {
    try {
      const id = req.params.id;
      const edit = await Student.findById(id);
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Fetched single student details succesfully",
        data: edit,
      });
    } catch (error) {
      res.status(StatusCode.BAD_REQUEST).json({
        status: false,
        messgae: "Internal server error",
        error: error,
      });
    }
  }

  async updateStudent(req,res){
     
    try{
      const id = req.params.id

      const updateStudent =await StudentModal.findByIdAndUpdate(
        id,
        req.body,
        {
          returnDocument: "after",
          runValidators: true
        }
      )
      if(!updateStudent){
        return res.status(StatusCode.BAD_REQUEST).json({
          status: false,
          message: "Student not found"
        })
      }
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Student updated succesfully",
        data: updateStudent
      })

    }
    catch(err){
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "Something went wrong",
        error: err
      })
    }
  }
   async deleteStudent(req,res){
    try{

      //the product will be deleted with the id
      const id = req.params.id
      const deleteStudent = await StudentModal.findByIdAndDelete(id)

      if(!deleteStudent){
        return res.status(StatusCode.BAD_REQUEST).json({
          status: false,
          message:"Student not found"
        })
      }
      return res.status(StatusCode.SUCCESS).json({
        status: true,
        message: "Student deleted succeessfully",
        data: deleteStudent
        
      })

    }
    catch(err){
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message:"something went wrong",
        error: err
      })
    }
  }





//with authentication student create and register

  async register(req, res){
    try{
      const { name, email, age, city, course, password, mobile } = req.body

      if(!name || !age || !course || !email || !password){
        return res.status(StatusCode.NOT_FOUND).json({
          status:false,
          message:"All fields are required"
        })
      }
      const existingUser = await Student.findOne({email})
      if (existingUser) {
        return res.status(400).json({
          status: false,
          message: "User already exists",
        });
      }
      // salt and hash the password
      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);

      const studentData = new Student({
        name,
        email,
        age,
        city,
        course,
        mobile,
        password: hashPassword
      })
      const data = await studentData.save();
      return res.status(StatusCode.CREATED).json({
        status: true,
        message: "Student registered successfully",
        data:req.body,
        password:hashPassword
      });
    }
    catch(error){
      res.status(StatusCode.SERVER_ERROR).json({
        status:false,
        message:"Something went wrong",
        error: error
      })
    }
  }

  async login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(StatusCode.BAD_REQUEST).json({
        status: false,
        message: "All fields are required",
      });
    }

    const studentExists = await Student.findOne({ email });
    if (!studentExists) {
      return res.status(StatusCode.BAD_REQUEST).json({
        status: false,
        message: "Student does not exist",
      });
    }


    const isMatch = await bcrypt.compare(password, studentExists.password);
    if (!isMatch) {
      return res.status(StatusCode.BAD_REQUEST).json({
        status: false,
        message: "Invalid credentials",
      });
    }

    const token = await jwt.sign({ 
        id: studentExists._id,
        name: studentExists.name,
        email: studentExists.email,
        mobile: studentExists.mobile,
        course:studentExists.course,
        city:studentExists.city,
        age:studentExists.age
        
    }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(StatusCode.SUCCESS).json({
      status: true,
      message: "Student Login successful",
    //   user:{
    //     id: userExist._id,
    //     name: userExist.name,
    //     email: userExist.email,
    //     phone: userExist.phone,
    //     role: userExist.role,
    //   },
      token: token,
    });
  }


}
module.exports = new StudentController();
