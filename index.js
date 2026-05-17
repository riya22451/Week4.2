import express from 'express';
const app=express();
const port=3000;
let todos=[];
app.use(express.json());
app.post('/',(req,res)=>{
    const todo={
        title:req.body.title,
        isCompleted:req.body.isCompleted
    }
    todos.push(todo);
    res.status(201).json(todo);
})
app.get('/',(req,res)=>{
    res.status(200).json(todos);
})
app.get('/',(req,res)=>{
    res.send('Hello World');
})
app.listen(port,()=>{
    console.log(`Server is running on the port ${port}`)
})