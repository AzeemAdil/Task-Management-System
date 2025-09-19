import express from 'express'
import User from '../models/user.model.js'

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const loginRouter = express.Router()

loginRouter.post('/' , async (req , res) => {

    const user = req.body
    const { email } = user
    
    console.log(user)

    if ( !user.email || !user.password ) {
        return res.status(400).json({ success: false, message: "enter all fields" })
    }

    try {
        let userInfo = await User.findOne({ email: user.email })
        const { userName } = userInfo
        let userRole = userInfo.role

        if (!userInfo) {
            return res.status(500).json({ success: false, message: "something went wrong" })
        }

        bcrypt.compare(user.password, userInfo.password, function (err, result) {
            if (result === true) {

                let token = jwt.sign({ email }, "secret");
                console.log("JWT token generated:", token);

                res.cookie("token", token, { path: '/' });
                res.cookie("userName" , userName , { path: '/'});
                
                return res.status(200).json({ success: true, message: "user exists" , userRole : userRole })
            } else if (result === false) {
                return res.status(200).json({ success: false, message: "wrong password" })
            }
            console.log(err)
            return res.status(500).json({ success: false, message: "something went wrong" })

        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "something went wrong" })
    }

})

export default loginRouter