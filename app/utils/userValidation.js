const joi = require("joi");

const useValidation = joi.object({
  name: joi.string().required().min(3).max(15),

  username: joi.string().required().min(3).max(10),

  email: joi.string().required().email(),

  address: joi.object({
    street: joi.string().required(),
    suite: joi.string().required(),
    city: joi.string().required(),
    zipcode: joi.string().required(),
  }),

  phone: joi.string().required(),
  website: joi.string().required(),

  company: joi.object({
    name: joi.string().required(),
    catchPhrase: joi.string().required(),
    bs: joi.string(),
  }),
});

module.exports = useValidation;
