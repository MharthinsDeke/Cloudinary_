require ('dotenv').config();
const mongoose = require('mongoose');
const DB= process.env.MONGODB_URL;
mongoose.connect(DB)
.then(()=>{
    console.log(`Database Connected Succesfully`);
    
})
.catch((error)=>{
    console.log(`Error Connecting to Database`, error.message);
    
})