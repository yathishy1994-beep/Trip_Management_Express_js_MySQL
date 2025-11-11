import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userModel from "../models/userModel.js";
import { generateTokens } from "../utils/generateTokens.js";

export const getalluser = async(req,res,next) =>{
    try{
        const users = await userModel.getuser();
        console.log("2"+users)
        res.status(201).json(users)
    }
    catch(err){
        next(err)
    }
}

// REGISTER
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existing = await userModel.findUserByEmail(email);
    if (existing) return res.status(400).json({ error: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    // Ensure createUser returns insertId
    const userId = await userModel.createUser(name, email, hashed);

    const user = { user_id: userId, email };

    // Generate JWTs
    const {accesstoken, refreshtoken} = generateTokens(user);
    

    // Save refresh token in DB
    await userModel.saveRefreshToken(userId, refreshtoken);

    res.status(201).json({accesstoken, refreshtoken});
  } catch (err) {
    console.error(err);
    next(err);
  }
};


// LOGIN
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findUserByEmail(email);
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid credentials" });

    const {accesstoken, refreshtoken} = generateTokens(user);
    await userModel.saveRefreshToken(user.user_id, refreshtoken);

    res.json({accesstoken, refreshtoken});
  } catch (err) {
    next(err);
  }
};

// REFRESH TOKEN
export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: "Missing refresh token" });

    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, async (err, userData) => {
      if (err) return res.status(403).json({ error: "Invalid refresh token" });

      const user = await userModel.findUserByEmail(userData.email);
      if (!user || user.refresh_token !== refreshToken)
        return res.status(403).json({ error: "Refresh token mismatch" });

      const tokens = generateTokens(user);
      await userModel.saveRefreshToken(user.user_id, tokens.refreshToken);
      res.json(tokens);
    });
  } catch (err) {
    next(err);
  }
};

// LOGOUT
export const logout = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    await userModel.saveRefreshToken(userId, null);
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    next(err);
  }
};
