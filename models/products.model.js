const mongoose = require("mongoose");



const productsSchem = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    require: true,
  },
  model: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "Mobile"
  }
});

// const productsSchema = new mongoose.model('Product', productsSchem);

module.exports = new mongoose.model('Product', productsSchem);