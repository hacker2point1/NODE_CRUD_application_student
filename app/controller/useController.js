const UserModal = require("../models/user")
const User = require("../models/user")
const { message } = require("../utils/employeeValidation")
const StatusCode = require("../utils/statusCode")
class UserController{

    async createUser(req,res){
        try{
            const user = await User.create(req.body)
            res.status(StatusCode.CREATED).json({
                status:true,
                message:"user created successfully",
                data:user
            })

        }
        catch(error){
            res.status(StatusCode.SERVER_ERROR).json({
                status:false,
                message: error.message
            })
            
        }
    }
}
module.exports = new UserController()