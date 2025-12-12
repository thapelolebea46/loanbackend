const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  uniqueNumber: { type: String, required: true, unique: true },
  
  pin: { type: String, required: true },
  payslip: { type: String},
  
  name: { type: String, required: true },
  surname:{type: String, required:true},
  
  status:{type: String,required:true},
});

module.exports = mongoose.model("User", userSchema);
