import TodoTasks from "../models/todoTasks.model.js";
import jwt from 'jsonwebtoken'

import InProgressTasks from "../models/inProgressTasks.model.js";

export async function patchTodoTask(req, res){
    const idOfTaskToEdit = req.params._id;
    const edits = req.body;

    try {

        if (!idOfTaskToEdit) {
            return res.status(400).json({ success: false, message: "Id not found" })
        }

        const taskToEdit = await TodoTasks.findByIdAndUpdate(idOfTaskToEdit, edits)

        if (!taskToEdit) {
            return res.status(400).json({ success: false, message: "task not found" })
        }

        res.status(200).json({ success: true, message: "Edited" })


    } catch (error) {
        console.log(`ERROR Editing data : `, error)
        return res.status(500).json({ success: false, message: "Internal server error", error });
    }
}

export async function getTodoTask(req, res){

    const token = req.cookies.token
    const decode = jwt.decode(token)
    const email = decode.email
    console.log(`email is  ${email}`)

    try {
        const tasks = await TodoTasks.find({email: email})
        console.log(tasks)
        res.status(200).json({ success: true, data: tasks })
    } catch (error) {
        console.log(`ERROR getting data : ${error}`)
        res.status(500).json({ success: true, message: "Server error" })
    }

}

export async function deleteTodoTask(req, res){
    const idOfTaskToDelete = req.params._id
    if (!idOfTaskToDelete) {
        res.status(404).json({ success: false, message: "_id not found can't delete" })
    }
    try {
        const deletedTask = await TodoTasks.findOne({ _id: idOfTaskToDelete })
        if (!deletedTask) {
            res.status(404).json({ success: false, message: "Task to delete not found" })
        }
        await TodoTasks.findOneAndDelete({ _id: idOfTaskToDelete })
        res.status(200).json({ success: true, message: "todoTask deleted" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Error deleting message ", error })
    }
}; 

export async function putTodoTask(req, res){
    const idOfTaskToMove = req.params._id;

    if (!idOfTaskToMove) {
        return res.status(404).json({ success: false, message: "_id not found can't delete" })
    }

    try {
        const taskToMove = await TodoTasks.findOne({ _id: idOfTaskToMove })

        if (!taskToMove) {
            return res.status(404).json({ success: false, message: "Task to move not found" })
        }

        await TodoTasks.findOneAndDelete({ _id: idOfTaskToMove });
        const movedTask = new InProgressTasks({ ...taskToMove._doc });
        await movedTask.save();
        res.status(200).json({ success: true, message: "task Moved to InProgress successfully" })

    } catch (error) {
        return res.status(500).json({ success: false, message: "Error moving task from todo to InProgress message", error })
    }

};
