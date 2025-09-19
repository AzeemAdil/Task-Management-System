import express from "express"

import { getTodoTask ,patchTodoTask , deleteTodoTask , putTodoTask } from "../controllers/todo.js";

const todoRouter = express.Router()

todoRouter.patch('/editTodoTask/:_id', patchTodoTask);

todoRouter.get('/todoTasks', getTodoTask);

todoRouter.delete('/todoTasks/:_id', deleteTodoTask);

todoRouter.put('/todoToInProgress/:_id', putTodoTask);

export default todoRouter