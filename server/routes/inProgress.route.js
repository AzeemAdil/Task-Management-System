import express from "express"
import { patchInProgressTask , getInProgressTask , deleteInProgressTask , putInProgressTask , putBackInProgressTask } from "../controllers/inProgress.js";

const inProgressRouter = express.Router()


inProgressRouter.patch('/editInProgressTask/:_id', patchInProgressTask);
inProgressRouter.get('/inProgressTasks', getInProgressTask);
inProgressRouter.delete('/inProgressTasks/:_id', deleteInProgressTask);
inProgressRouter.put('/inProgressToTodo/:_id', putInProgressTask);
inProgressRouter.put('/inProgressToCompleted/:_id', putBackInProgressTask);


export default inProgressRouter