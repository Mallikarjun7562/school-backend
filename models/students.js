const mongoose = require("mongoose");
const Schema=mongoose.Schema


const StudentSchema=new Schema({
    name:{type:"String",required:true},
    DOB:{type:"String",require:true},
    father_name:{type:"String"},
    mother_name:{type:"String"},
    class:{type:"String"},
    section:{type:"String"},
    phone:{type:"String"},
    address:{type:"String"},
    pen_no:{type:"String"},
    is_active:{type:"Boolean",default:true},
    created_at:{type:"Date",default:Date.now},
    updated_at:{type:"Date",default:Date.now}
})

module.exports=mongoose.model("Student",StudentSchema)  
