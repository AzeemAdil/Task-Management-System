
import jwt from 'jsonwebtoken'


export const authorization = (req, res, next) => {

    console.log(" recieved Cookies:" , req.cookies)
    const token = req.cookies.token;
    console.log("token:", token)

    if (!token) {
        return res.status(401).json({ message: "No token found, access denied" });
    }
    
    try {
        jwt.verify(token, 'secret');
        next(); 
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token, access denied" });
    }
};