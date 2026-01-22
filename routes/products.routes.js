const express = require("express");
const app = express();
const router = app.router;

const {getProducts, updateProducts, deleteProducts, createProducts} = require('../handlers/products.handler.js')


// get route
router.get('/', getProducts)
router.put('/', updateProducts)
router.delete('/:id', deleteProducts)
router.post('/', createProducts)

module.exports = router;