const express = require('express')
const router = express.Router()
const {getRiders,createRider}=require('../Controllers/RiderController')


router.get('/riders',getRiders);
router.post('/riders', createRider);
module.exports = router