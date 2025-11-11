// utils/paginate.js
import db from "../src/config/db.js";

export async function paginate(tableName, orderBy, page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    // Construct SQL manually for identifiers (safe because you control table names)
    const sql = `
        SELECT * FROM ${tableName}
        ORDER BY ${orderBy} DESC
        LIMIT ? OFFSET ?
    `;

    const [rows] = await db.query(sql, [limit, offset]);

    const countSql = `SELECT COUNT(*) AS total FROM ${tableName}`;
    const [[{ total }]] = await db.query(countSql);

    return {
        data: rows,
        pagination: {
            total,
            page,
            limit,
            total_pages: Math.ceil(total / limit),
        },
    };
}
