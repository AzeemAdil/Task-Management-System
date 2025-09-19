import express from 'express'
import User from '../models/user.model.js'

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const signUpRouter = express.Router()

signUpRouter.post('/', async (req, res) => {
    const user = req.body

    const { email } = user

    if (!user.email || !user.password) {
        return res.status(400).json({ success: false, message: "enter all fields" })
    } else  {          
        const userExists = await User.exists({ email: email }); 
        if (userExists) {
            return res.status(400).json({ success: false, message: "already signed up" });
        }
    }

    try {
        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(user.password, salt, async (err, hash) => {
                user.password = hash;

                const newUser = new User(user)

                if (!newUser) {
                    res.status(500).json({ success: true, message: " new user not created created " })
                }
                await newUser.save();

                let token = jwt.sign({ email }, "secret")
                console.log("JWT token generated:", token)

                res.cookie("token", token, { path: '/' });

                res.status(200).json({ success: true, message: "new user created " })
            })
        })
    } catch (error) {
        console.log(`ERROR in creating : ${error}`)
        res.status(500).json({ success: false, message: "Can't make the new user" })
    }
})

export default signUpRouter