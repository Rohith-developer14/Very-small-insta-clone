const express  = require("express");
const app = express();
const port = 8080;
const path = require("path");

const methodOverride = require('method-override')

const { v4 : uuidv4 } = require("uuid") ;



app.use(express.urlencoded({ extended: true }));// app.use(express.json());
app.use(methodOverride('_method'));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let bits = [
    {
        username : "Dog",
        id : uuidv4(),
        content : "I am a cute Dog",
        dp : "https://cdn.shopify.com/s/files/1/0086/0795/7054/files/Golden-Retriever.jpg?v=1645179525"
        

    },
    {
        username : "Cat",
        id : uuidv4(),
        content : "I am a cute Dog",
        dp : "https://headsupfortails.com/cdn/shop/articles/Bengal_Cat_1.jpg?v=1754376983"
    },
    
    {
        username : "Tiger",
        id : uuidv4(),
        content : "I am Cute But very dangerous",
        dp : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCUnkdn01n3NnFyhs6wOYGZKwlCt7JWM1glg&s"
    },

    


];
app.get("/bits",(req,res)=>{
        console.log("listening");
        res.render("index2",{bits});

    })






app.get("/bits/new",(req,res)=>{
    res.render("new2");
})
app.post("/bits",(req,res)=>{
    let {username , content,dp} = req.body;
    let id =uuidv4();
    bits.push({username,content,dp});

    res.redirect("/bits")
})

app.patch("/bits/:id",(req,res)=>{
    let {id}=req.params;
    let newContent = req.body.content;
    let bit = bits.find((p)=> id===p.id);
    bit.content = newContent;
    console.log(bit);
    res.redirect("/bits");
})

app.get("/bits/:id/edit",(req,res)=>{
    let {id}=req.params;
    let bit = bits.find((p)=> id===p.id);
    res.render("edit2",{bit});
})


app.listen(port,()=>{
    console.log("listining to post");
})