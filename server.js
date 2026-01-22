const express = require("express");
const app = express();
const PORT = 5000;

const productsRoutes = require('./routes/products.routes.js')
const {connectDatabase} = require('./db/connect-db.js')

app.use(express.json())

connectDatabase()


app.use('/products', productsRoutes)


app.listen(PORT, () => {
  console.log(`server is runing on ${PORT}`);
});