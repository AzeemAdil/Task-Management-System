import mongoose from 'mongoose'

const completedTaskSchema = new mongoose.Schema({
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


const CompletedTasks = mongoose.model('CompletedTasks' , completedTaskSchema , 'completedTasks')


export default CompletedTasks;
