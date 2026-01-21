const mongoose = require('mongoose');

const connection  = mongoose.connect('mongodb://0.0.0.0/nbpdcl').then(()=>{
    console.log("MongoDB connected successfully");
})

module.exports = connection;