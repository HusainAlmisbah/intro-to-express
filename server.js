const express = require('express')

const app = express()


app.use(express.static('public'))


app.get('/',function(req,res){
    console.log(__dirname)
    res.send("Hello this is Husain")
 
})


app.get('/about',function(req,res){
    res.sendFile(__dirname + '/views/about.html')
})


app.get('/test',function(req,res){
    res.send("sucess")
})


app.listen(3000,function(){
    console.log('App is working')
})
