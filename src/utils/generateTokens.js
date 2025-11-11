import dotenv from "dotenv"
import jwt from "jsonwebtoken"

dotenv.config()

export const generateTokens = (user) =>{
    const accesstoken = jwt.sign(
        {userID: user.user_id, email: user.email},
        process.env.JWT_SECRET,
        {expiresIn:"1hr"}
    );

    const refreshtoken = jwt.sign(
        {user_id:user.user_id, email:user.email},
        process.env.JWT_REFRESH_SECRET,
        {expiresIn:"7d"}
    )
    return {accesstoken, refreshtoken}
}
