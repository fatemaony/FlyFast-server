const { Schema, model } = require("mongoose");

const RiderSchema = new Schema({
  name:{
    type:String,
    require:true
  },
  nid:{
    type:Number,
    require:true
  },
  age:{
    type:Number,
    require: true
  },
  gender:{
    type:String,
    require:true
  },
  email:{
    type:String,
    require:true
    
  },
  phone:{
    type:Number,
    require:true,
    maxLength:11
  },
  address:{
    type:String,
    require:true
  },
   warehouse:{
    type:String,
    require:true
   },
   vehicle:{
    type:String
   },
   role:{
     type:String,
     default:"Rider"
   },
   createAt:{
    type: Date,
    default: Date.now
  }

})

const RiderModel= model("Riders", RiderSchema)
module.exports = RiderModel