import User from "../model/schema.js"

export const createAccount= async(req,res)=>{
    try {
      const{name,email,password,number}=req.body
   if(!name || !email || !password || !number){
      return res.status(400).json({success:false,message:"All fields are required"})
   }

   const payload={ id:id, name:name, email:email,password:password , number:number }
   User.push(payload)
   
   console.log(User)
   res.status(201).json({message:"this is user created successfully"})
      
   } catch (error) {
      
   return res.status(500).json({success:false,message:"Internal server error"})
   
}
}


// export const   getAllEmployee=async(req,res)=>{

//    res.json({data:employeeDatabase})
// }


// export const getUpdateEmployee=async(req,res)=>{
//    try {
//        const id = req.params.id;
//   const { name,salary,email,department } = req.body;

//   const user = employeeDatabase.find((item) => item.id == id);

//   if (!user) {
//     return res.status(404).json({
//       success: false,
//       message: "User not found"
//     });
//   }

//   user.name = name;
//   user.salary=salary;
//   user.email=email;
//   res.json({success: true,message: "User updated successfully",data: user});
      
//    } catch (error) {
//       return res.status(500).json({success:false,message:"Internal server error"})
      
//    }
 
// };


// export const getDeleteEmployee=async(req,res)=>{
//    const id=req.params.id
//    const index=employeeDatabase.findIndex(item=>item.id==id)
//    const deletedUser=employeeDatabase.splice(index,1);
//    res.json({success:true,message:"user deleted successfully",data:deletedUser})
// }
