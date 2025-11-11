import * as categoryModel from "../models/categoryModel.js";

export const createCategory = async (req, res, next) => {
  try {
    const { title, image_url, event_count } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const result = await categoryModel.createCategory(title, image_url, event_count);

    res.status(201).json({
      message: "Category created successfully",
      category_id: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await categoryModel.getAllCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await categoryModel.getCategoryById(id);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, image_url, event_count } = req.body;

    const result = await categoryModel.updateCategory(id, title, image_url, event_count);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category updated successfully" });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await categoryModel.deleteCategory(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    next(error);
  }
};
