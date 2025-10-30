
const mongoose = require('mongoose');
 const userSchema= new mongoose.Schema({
    fname:{ type: String, required: true,index:true},
    lname:{ type: String, required: true,index:true},
    nationalId:{ type: String, required: true, unique: true, index:true},
    email:{ type: String, required: true, unique: true, index:true},
    password:{ type: String, required: true},
    role:{ type: String, enum:['user','responder','admin'], default:'user'},
    userId:{ type: String, required: true, unique: true, index:true},
},
{timestamps:true}
);
 userSchema.index({ userId:1, createdAt:-1 });

 const User= mongoose.model('User', userSchema);
 module.exports=User;