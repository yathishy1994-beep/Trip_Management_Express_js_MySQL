import db from "../config/db.js"

export const createUser = async (name , email , hashedPassword) =>{
    const [result] = await db.query("insert into users (name , email , password) values(?,?,?)"
        ,[name, email, hashedPassword]
    );
return result.insertId;
};

export const getuser = async()=>{
    const [row] = await  db.query("select * from users")
    console.log(row);
    return row ;
}


export const findUserByEmail = async (email) =>{
    const [row] = await db.query("select * from users where email = ?",[email]);
    return row[0];
};

export const saveRefreshToken = async (userId , refreshtoken)=>{
    await db.query("update users set refresh_token = ? where user_id = ?" ,
        [
            refreshtoken,
            userId
        ]
    )
}