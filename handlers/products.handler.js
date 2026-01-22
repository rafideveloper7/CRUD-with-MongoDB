const mongoose = require('mongoose')
// const { default: mongoose } = require("mongoose");
const Product = require("../models/products.model");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      isSuccess: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      isSuccess: false,
      message: "failed to fetch products",
    });
  }
};

const createProducts = async (req, res) => {
  try {
    const { name, price, category, model, image } = req.body;

    // basic validation
    if (!name || !price) {
      return res.status(400).json({
        isSuccess: false,
        message: "name and price are required",
      });
    }

    // duplicate check (define what makes product unique)
    const existingProduct = await Product.findOne({ name });

    if (existingProduct) {
      return res.status(400).json({
        isSuccess: false,
        message: "product already exists",
      });
    }

    // create & save
    const newProduct = await Product.create({
      name,
      price,
      category,
      model,
      image,
    });

    res.status(201).json({
      isSuccess: true,
      message: `product ${newProduct.name} added successfully`,
      data: newProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      isSuccess: false,
      message: "internal server error",
    });
  }
};

const updateProducts = async (req, res) => {
  res.send({
    message: "update products route",
  });
};

const deleteProducts = async (req, res) => {
  try {
    const { id } = req.params;

    // validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        isSuccess: false,
        message: "invalid product id",
      });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        isSuccess: false,
        message: "product not found",
      });
    }

    res.status(200).json({
      isSuccess: true,
      message: `product ${deletedProduct.name} deleted successfully`,
      data: deletedProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      isSuccess: false,
      message: "internal server error",
    });
  }
};

module.exports = {
  getProducts,
  updateProducts,
  deleteProducts,
  createProducts,
};