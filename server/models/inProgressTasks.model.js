import mongoose from 'mongoose'

const inProgressTaskSchema = new mongoose.Schema({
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


const InProgressTasks = mongoose.model('InProgressTask' , inProgressTaskSchema , 'inProgressTasks')

export default InProgressTasks;