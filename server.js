const express = require ('express');
require('./config/database');
const PORT = process.env.PORT || 3300

const app = express();

app.listen(PORT,()=>{
    console.log(`Server is listening to Port: ${PORT}`); 
})
