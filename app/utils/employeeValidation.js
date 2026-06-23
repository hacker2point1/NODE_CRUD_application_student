// const { name } = require("ejs")
const Joi = require("joi")
// const joi = require("joi")


const studentValidation = Joi.object({
    name:Joi.string()
    .required()
    .min(3)
    .max(15)
    .message({
        'string.base':"name is required"
    }),
    email:Joi.string()
    .required()
    .email()
    .message({
        'string.base':"email is required"
    }),
    age:Joi.number()
    .required()
    .min(18)
    .message({
        'number.min':"age should not be less than 18"
    }),
    course:Joi.string()
    .min(2),

    city:Joi.string()
    .required(),

    mobile:Joi.string()
    .required()
    .min(10)
    .max(10)
    .message({
        'string.base':"phoner number should be an number",
        'string.min':"number should be atleat 10 number",
        'string.max':"number not exceed 10 number"
    })
    

})

module.exports = studentValidation