const Rider = require("../Models/RiderModel")
const {get, post} = require('../Routes/RiderRoute')

const getRiders =async(req, res)=>{
  try {

    const allRiders = await Rider.find();
    if (!allRiders || allRiders.length===0) {
      res.json({
        message:"there is no rider"
      })
      
    }
    res.status(200).json({
      success:true,
      Riders : allRiders
    })
    
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"internal server error"
    })
  }
} 


const createRider = async(req, res)=>{
   try {
    const riderData = req.body;
    // Process and save to database
    const result = await Rider.create(riderData); // Example using Mongoose
    res.status(201).json({ insertedId: result._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


module.exports = {getRiders, createRider}