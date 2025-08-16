import axios from "axios";

 

const URL = 'http://localhost:8085';
 const token = sessionStorage.getItem("token")


 export  const  getProductCategory = async (category)=>{
     
    try {
        
         const res =  await axios.get(`${URL}/productapi/getCategoryProduct/${category}`)
          
           return res.data;
    } catch (error) {
         console.error("Error fetching products:",error);
         return [];

        
    }
 }
  export const getCart = async (user_id) =>{
     const token = sessionStorage.getItem('token');
      if(!token){
          throw new Error("Token not found in sessionStorage");
      }
     try {
 const res = await axios.get(`${URL}/productapi/getproductscart/${user_id}`,
{
        headers: {
          Authorization: `token ${token}`, 
        },
      }

 )
 console.log("user get Cart ", res);
 console.log("user get Cart ", res.data);
  return res;
     } catch (error) {
       console.error("Error fetching products:",error);
         return [];
      
     }
  } 

 export const allProduct = async ()=>{
   
     try {
         const res = await axios.get(`${URL}/productapi/getproducts`)
        return res;
     } catch (error) {
         console.error(error);
        
     }

 }
  export  const sentOtp = async (email)=>{
      try {
        
         const res = await axios.post(`${URL}/user/SentOtp/`,{email})
          return res;
      } catch (error) {
        console.error(error);
        
      }
  }
   export const  VerifyOtp = async (data)=>{
     try {
        
         const res = await axios.post(`${URL}/user/VerifyOtp/` ,data ,{
             headers: {
        'Content-Type': 'application/json',
      }
         })
          return res;
     } catch (error) {
        console.error(error);
        
     }
   }
    export const ResetPassword = async (data ) =>{
       
      try {
        const res = await  axios.post(`${URL}/user/resetPassword/`, data)
        return res
        
      } catch (error) {
         console.error(error)
        
      }
    }

export const deleteProductCart = async (product_id)=>{
   const token = sessionStorage.getItem('token');
  try { 


    const res = await axios.delete(`${URL}/productapi/deleteproductbyuser/${product_id}`,{
    
    headers: {
      Authorization:`Bearer ${token}`
    }}
  )
  return res
  } catch (error) {
     console.error(error)
    }
   
} 
export const getproductbysellerInactive = async(user_id)=>{
    try {
      const res =  await axios.get(`${URL}/productapi/getproductbysellerbyid/${user_id}`,
        {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      return res;
      
    } catch (error) {
       console.error(error)
      
    }
}
 export const getseller = async (user_id)=>{
   try {
    
     const res = await axios.get(`${URL}/seller/getseller/${user_id}`,
       {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

     )
       return res;

   } catch (error) {
     console.error(error);

   }
 }

 export const getSellerProfile = async (user_id)=>{
   console.log('userID', user_id)
  try {
    const res = await axios.get(`${URL}/seller/getProfile/${user_id}`,
       {
        headers: {
          Authorization: `Bearer ${token}`,
        
        }
      }
    )
    return res;
  } catch (error) {
    console.log(error)
  }
 }