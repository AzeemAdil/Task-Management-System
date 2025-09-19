import express from "express"
import { deleteCompletedTask, getCompletedTask, patchCompletedTask, putCompletedTask } from "../controllers/completed.js";

const completedRouter = express.Router()


completedRouter.patch('/editCompletedTask/:_id', patchCompletedTask );

completedRouter.get('/completedTasks', getCompletedTask )

completedRouter.delete('/completedTasks/:_id', deleteCompletedTask )

completedRouter.put('/completedToInProgress/:_id', putCompletedTask )



export default completedRouter