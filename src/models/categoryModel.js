import db from "../config/db.js";

export const createCategory = async (title, image_url, event_count) => {
  const [result] = await db.query(
    `INSERT INTO tour_categories(title, image_url, event_count) VALUES (?, ?, ?)`,
    [title, image_url || null, event_count || 0]
  );
  return result;
};

export const getAllCategories = async () => {
  const [rows] = await db.query(`SELECT * FROM tour_categories ORDER BY category_id DESC`);
  return rows;
};

export const getCategoryById = async (id) => {
  const [rows] = await db.query(`SELECT * FROM tour_categories WHERE category_id = ?`, [id]);
  return rows[0];
};

export const updateCategory = async (id, title, image_url, event_count) => {
  const [result] = await db.query(
    `UPDATE tour_categories SET title = ?, image_url = ?, event_count = ? WHERE category_id = ?`,
    [title, image_url, event_count, id]
  );
  return result;
};

export const deleteCategory = async (id) => {
  const [result] = await db.query(`DELETE FROM tour_categories WHERE category_id = ?`, [id]);
  return result;
};
