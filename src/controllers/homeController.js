import { getHomeData } from "../models/homeModels.js";

export const getHomePageData = async(req , res , next)=>{
    try{
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const data = await getHomeData(page, limit);
        res.json({
            success: true,
            message: "Home page data fetched successfully",
            data,
        })
    } catch(error){
        console.error("sql error",error.sqlMessage || error.message);
        next(error);
    }
};