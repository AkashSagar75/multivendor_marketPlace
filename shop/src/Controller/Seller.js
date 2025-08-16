const db = require('../Config/db')

   exports.getseller = async (req, res)=>{
     
    const user_id =req.params.user_id;
      if(!user_id){
         return res.json({message: "invalid User id"})
      }
    const sql = `SELECT * from users where user_id = ?`
     db.query(sql, [user_id], (err, result)=>{
         if(err)
         { 
             return res.status(500).json({error: "Internal Error", message: err.message})
         }
         else{
             return res.status(200).json({
               success: true,
               message: "user get successfully",
               
             })
         }
     })

   }

   exports.getProfile = async (req, res)=>{
     
     const user_id = req.params.user_id;
      console.log("user", user_id)
    if(!user_id){
       return res.status(401).json({message: "user is not found "})
    }
    const sql = `SELECT 
              u.user_id,
              u.full_name,
              u.email,
              u.phone_no,
              u.role,
              u.created_at AS user_created_at,

              p.profile_id,
              p.dob,
              p.gender,
              p.profile_pic,
              p.bank_details,
              p.store_details,
              p.address_details,
              p.created_at AS profile_created_at,
              p.updated_at

            FROM users u
            JOIN profile p ON u.user_id = p.user_id
            WHERE u.user_id = ?

    `;

    db.query(sql, [user_id],(err,result)=>{
    if(err){
       return res.status(500).json({message:"internal error"})
    }
    else{
       return res.status(200).json({
         success: true,
         data: result
       })
    }

    })
   }