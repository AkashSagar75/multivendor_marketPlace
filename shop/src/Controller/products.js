const db = require('../Config/db.js')
const path = require('path');
const multer = require('multer');
 const Razorpay = require('razorpay')
 const Crypto = require('crypto');
const fs = require('fs');


 const razorpay = new Razorpay({

  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET_ID

 })

exports.getproducts = (req,res)=>{
     
     const myslq = 'SELECT * from products';

      db.query(myslq, [],(err,results)=>{
         
        if(err)
        {
            return res.status(500).json({error: "internal error"})
            
        }
        res.status(200).json(results);
      })
    
}

exports.addCart = (req,res)=> {
   
  const user_id = req.body.user_id
  const { product_id, quantity, product_name, product_description, product_price, product_image } = req.body;
 

  if (!user_id || !product_id) {
    return res.status(400).json({ message: 'Required fields missing' });
  }
  
  const sql = `INSERT INTO cart (user_id, product_id, quantity, product_name, product_description, product_price,product_image)
  VALUES (?, ?, ?, ?, ?, ?,?)
  ON DUPLICATE KEY UPDATE
      quantity = VALUES(quantity),
      product_name = VALUES(product_name),
      product_description = VALUES(product_description),
      product_price = VALUES(product_price)`;

      
    db.query(sql, [user_id, product_id, quantity,product_name, product_description,product_price, product_image], (err, results)=>{
     
      let responsearray= [];


      if(err)
      {
         return res.status(500).json({massage: 'Internal Error'});
      }
      else{
        console.log(results)
          responsearray.push({
           massage: "Item add to Cart",
          result: results
         })
          console.log("")
         return res.status(200).json(responsearray);
         
      }
    })
                    
}

exports.getproductscart = (req,res)=>{
   const user_id = req.params.user_id;

   if(!user_id)
   {
     return res.status(400).json({message: 'User ID is required'})
   }
   const sql = `SELECT * FROM cart WHERE user_id = ?`;
   db.query(sql, [user_id], (err, results) => {
    if (err) {
      return res.status(500).json({ message: `Internal Server Error: ${err}` });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'No products found in cart' });
    }
      const arraydata = []
        
      results.forEach(row => {
      arraydata.push({
        user_id: row.user_id,
        product_id: row.product_id,
        quantity: row.quantity,
        product_name: row.product_name,
        product_description: row.product_description,
        product_price: row.product_price,
        product_image: row.product_image
      });
    });
    return res.status(200).json(arraydata);
  });
}

exports.getproductsbyproductid = (req,res)=>{
   const product_id = req.params.id;
   if(!product_id)
   {
     res.status(500).json({message: `Internal Server Error: ${err}` })
   }
   const sql = `SELECT * FROM products where product_id = ?`

   db.query(sql, [product_id], async(err, results)=>{
     
    if(err){
       return res.status(500).json({ message: `Internal Server Error: ${err}` })
    }
    else{
       return res.status(200).json(results)
    }
   })
}

exports.deleteproductbyuser = (req,res)=>{
   
     const product_id = req.params.id;
  const user_id = req.user.id
      
      console.log("req.params.id:", req.params.id);
console.log("req.user:", req.user.id);
 
    const sql = 'DELETE FROM cart WHERE product_id = ? AND user_id = ?';

    db.query(sql,[product_id,user_id], (err, results)=>{

      if(err){

        return res.status(500).json({ message: 'Internal Server Error' });
      }
       else{

        return res.status(200).json({
          message: 'Cart deleted successfully for user',
          result: results})
       }
    })

}


 
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 3 * 1024 * 1024 }, 
}).array('images', 5);

exports.addproduct = (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      return res
        .status(400)
        .json({ message: 'Error not uploading files', error: err });
    }

    const image_url = req.files.map((file) => 'public/' + file.filename);
    console.log(image_url)

    const {
  name,
  category,
  description,
  price,
  stock,
  weight,
  discount,
  status,
  user_id,
} = req.body;

const sql = `INSERT INTO products 
  (name, category, description, price, stock, weight, discount, status, user_id, images)
VALUES 
  (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(
      sql,
      [
    name,
    category,
    description,
    price,
    stock,
    weight,
    discount,
    status || 'inactive',
    user_id,
    JSON.stringify(image_url),
  ],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            message: 'Error saving to database',
            error: err,
          });
        }
        return res.status(200).json({ message: 'Product added successfully' });
      }
    );
  });
};

   exports.paymentOrder =  async (req,res)=>{
     const {amount ,currency } = req.body;
     
      const options = {
        amount: amount,
        currency: currency ||'INR',
        receipt: 'recript_'+Math.floor(Math.random()*10000),
         
      };
      console.log(options)
      try {
         const order = await razorpay.orders.create(options)
         console.log(order);
         
        res.status(200).json(order);
      } catch (error) {
        
            console.log(error);
            res.status(500).send('Failed to create order');
      }

   }

   exports.verifyPayment = async (req,res)=>{
     
    const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body

     const generated_signature = crypto
     .createHmac('sha256', process.env.RAZORPAY_KEY_ID)
     .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest('hex');

     if(generated_signature === razorpay_signature){
       res.status(200).json({ status: 'success', message: 'Payment verified successfully' });
     }
      else{
       res.status(400).json({ status: 'fail', message: 'Payment verification failed' });
      }
   }
    exports.autoSearch = (req, res) =>{
       const searchItem = req.query.q;

        if(!searchItem){
           
          return res.status(400).json({error: 'Missing query'})
        }
       
        const sql = `SELECT * FROM products WHERE name LIKE ? OR 
            name LIKE ? OR 
            description LIKE ? OR 
            price LIKE ? OR 
            weight LIKE ? OR
            category LIKE ?
            LIMIT 10` 

            const   searchData = `%${searchItem}%` 
             db.query(sql, [searchData,searchData,searchData,searchData,searchData, searchData], (err, result)=>{

              if(err){
                 return res.status(500).json({err: err.message})
              }
               else{
                 return res.status(200).json(result);
               }
             })
    }

     exports.getCategoryProduct = async (req, res)=>{
       const  category = req.params.category;

       const sql = `SELECT * FROM products WHERE category = ?`

       db.query(sql, [category], (err, result)=>{
        if(err)
        {
           return res.status(500).json({err: err.message});
        }
        else{
          return res.status(200).json(result);
        }

       })
      
      }

  exports.getproductbysellerbyid = async (req,res)=>{
     
     const user_id =req.params.user_id;
      if(!user_id){
         return res.json({message: "invalid User id"})
      }
     const sql = `SELECT * from products WHERE user_id = ?`
      
     db.query(sql,[user_id], (err,result)=>{
       if(err){
         return res.status(500).json({message: err.message})
       }
       else{
         return res.status(200).json({
            message: "get the products",
          success: true,
          data: result
         })
       }
     })

  }