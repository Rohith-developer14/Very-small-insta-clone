// const express  = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// const methodOverride = require('method-override')

// const { v4 : uuidv4 } = require("uuid") ;




// app.use(express.urlencoded({ extended: true }));// app.use(express.json());
// app.use(methodOverride('_method'));

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));
// app.use(express.static(path.join(__dirname,"public")));

// let posts = [
//     {
//         username : "Rohith",
//         id : uuidv4(),
//         content : "I love coding!"
//     },
//     {
//         username : "Shradhakhapara",
//         id : uuidv4(),
//         content : "Hard work is important to achive success"
//     },
//     {
//         username : "rahul kumar",
//         id : uuidv4(),
//         content : "I got selected for my first internship!"
//     },


// ];


// app.get("/posts",(req,res)=>{
//     res.render("index",{posts});
// })

// app.get("/posts/new" , (req,res)=>{
//     res.render("new")

// })

// app.post("/posts",(req,res)=>{
//     let {username , content} = req.body;
//     let id = uuidv4();
//     posts.push({id,username , content});
//     res.redirect("/posts");
// })
// app.get("/posts/:id",(req,res)=>{
//     let {id}=req.params;
//     console.log(id);
//     let post = posts.find((p)=> id===p.id);
    
//     res.render("show",{post});
// })

// app.patch("/posts/:id",(req,res)=>{
//     let {id}=req.params;
//     let newContent = req.body.content;
//     let post = posts.find((p)=> id===p.id);
//     post.content = newContent;
//     console.log(post);
//     res.redirect("/posts");
// })

// app.get("/posts/:id/edit",(req,res)=>{
//     let {id}=req.params;
//     let post = posts.find((p)=> id===p.id);
//     res.render("edit",{post});



// })
// app.delete("/posts/:id",(req,res)=>{
//     let {id} = req.params;
//     posts = posts.filter((p)=> id!==p.id);
//     // res.send("delete success");
//     res.redirect("/posts");

// })

// app.listen(port,()=>{
//     console.log("listining to post");
// })