const express = require('express');
const router = express.Router();

 const {verifyToken} = require('../Middleware/authuser')
const productController = require('../Controller/products')

router.get('/getproducts', productController.getproducts);

router.post('/addCart',verifyToken, productController.addCart)
router.get('/getproductscart/:user_id', verifyToken,productController.getproductscart)
router.get('/getproductsbyproductid/:id', productController.getproductsbyproductid)
router.post('/addproduct',verifyToken, productController.addproduct)
 router.post('/paymentOrder',productController.paymentOrder);
 router.post('/verifyPayment', productController.verifyPayment);
 router.get('/autoSearch', productController.autoSearch);
 
 router.get('/getCategoryProduct/:category',productController.getCategoryProduct);
 router.get('/getproducts',productController.getproducts);

router.delete('/deleteproductbyuser/:id', verifyToken, productController.deleteproductbyuser)


/**Seller */
 router.get('/getproductbysellerbyid/:user_id', verifyToken, productController.getproductbysellerbyid)
module.exports = router;