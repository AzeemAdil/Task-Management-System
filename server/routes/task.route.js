
import express from "express"
import TodoTasks from "../models/todoTasks.model.js";


const taskRouter = express.Router()


taskRouter.post('/', async (req, res) => {
    const task = req.body
    
    if (!task.task || !task.taskDescription) {
        res.status(400).json({ success: false, message: "Enter all fields" })
    }
    try {
        const  newTask = new TodoTasks(task);
        await newTask.save();
        res.status(200).json({ success: true, message: "Data saved successfully" })
        
    } catch (error) {
        console.log(`ERROR in saving : ${error}`)
        res.status(500).json({ success: false, message: "Can't save the data/payload" })
    }
});



export default taskRouter