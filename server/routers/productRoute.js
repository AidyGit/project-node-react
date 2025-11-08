const verifyWT = require("../middleware/verifyWT")
const express = require("express")
const router = express.Router()
const productController = require("../constroller/productController")
const verifyRole = require("../middleware/verifyRole")

router.get("/products",productController.getAllProduct)
router.post("/addProduct",verifyWT,verifyRole, productController.addProduct)
router.put("/updateProduct",verifyWT,verifyRole,productController.updateProduct)
router.delete("/deletProduct",verifyWT,verifyRole, productController.deleteProdect)
router.delete("/deletAllProduct",verifyWT,verifyRole, productController.deleteAllProdect)
router.get("/:id", productController.getById)


module.exports = router