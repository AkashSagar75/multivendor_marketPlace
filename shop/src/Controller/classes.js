const db = require('../Config/db')

 exports.getclass = (req,res)=>{
    
     const sql = `SELECT * FROM classes`;

     db.query(slq , [], (err, results)=>{

        if(err)
        {
             return res.status(500).json({error:'internal error'});
        }
        res.status(200).json(results);
     })
     

 }