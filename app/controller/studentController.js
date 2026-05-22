const StudentModal = require("../models/student");
const Student = require("../models/student");
const StatusCode = require("../utils/statusCode");

class StudentController {
  async createStudent(req, res) {
    try {
      const { name, email, age, course, city, mobile } = req.body;
      const student = new Student({
        name,
        email,
        age,
        course,
        city,
        mobile,
      });

      const data = await student.save();
      return res.status(StatusCode.CREATED).json({
        status: true,
        message: "Student created successfully",
      });
    } catch (error) {
      return res.status(StatusCode.SERVER_ERROR).json({
        status: false,
        message: "Can not create Student",
        error: error,
      });
    }
  }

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
        messgae: "Internal server errror",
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
}
module.exports = new StudentController();
