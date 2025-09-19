import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db.js";

import { authorization } from './middlewares/authorization.js'
 
import todoRouter from "./routes/todo.route.js";
import inProgressRouter from "./routes/inProgress.route.js";
import completedRouter from "./routes/completed.route.js";
import taskRouter from "./routes/task.route.js";
import loginRouter from './routes/login.route.js'
import signUpRouter from "./routes/signUp.route.js";
import User from "./models/user.model.js";

const app = express();

app.use(cookieParser());
dotenv.config();


const frontEndPort = process.env.FRONTEND_URL

app.use(cors({
    origin: frontEndPort,
    credentials: true 
}));



app.use(express.json());

app.options('*', cors()); // Enable CORS preflight handling

app.use('/api', authorization , taskRouter);
app.use('/api', authorization , todoRouter);
app.use('/api', authorization , inProgressRouter);
app.use('/api', authorization , completedRouter);
app.use('/login',  loginRouter );
app.use('/signUp', signUpRouter);
app.get('/users' , async (req , res )=>{
    try {
        const users = await User.find({})
        res.status(200).json({ success: true , message : "users fetched" , users: users })
    } catch (error) {
        console.log("ERROR" , error)
        res.status(500).json({ success: false , message : "ERROR cant fetch users" })
    }
})

const PORT = process.env.PORT;

console.log(process.env.MONGO_URI);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server listening at PORT: ${PORT}`);
});