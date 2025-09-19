import mongoose from 'mongoose'

const todoTasksSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true
    },
    taskDescription: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    }
} , {timestamps: true})


const TodoTasks = mongoose.model('TodoTasks' , todoTasksSchema , 'todoTasks')


export default TodoTasks;
