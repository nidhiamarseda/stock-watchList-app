const express = require('express');
const app = express();



app.listen(8000, (err) => {
    console.log("Server Started on PORT:8000")

    if(err){
        throw err
    }
})