const Student=require("../models/students")

const addStudent=async(req,res)=>{
    try {
        const {name,DOB,father_name,mother_name,section,class:studentClass,phone,address,pen_no}=req.body
        console.log("Request body:", req.body); // Debugging log
        if(!name || !DOB || !studentClass){
            return res.status(400).json({message:"Name, DOB and Class are required"})
        }   
        const student=new Student({
            name,
            DOB,
            father_name,
            mother_name,
            class:studentClass,
            section,
            phone,
            address,
            pen_no
        })
        await student.save()
        res.status(201).json(student)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

const getStudents=async(req,res)=>{
    try {
        const students=await Student.find() 
        res.status(200).json(students)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

const getStudentById=async(req,res)=>{  
    try {
        const student=await Student.findById(req.params.id)
        if(!student){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json(student)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

const updateStudent=async(req,res)=>{
    try {
        const student=await Student.findByIdAndUpdate(req   
        .params.id,req.body,{new:true})
        if(!student){
            return res.status(404).json({message:"Student not found"})
        }           
        res.status(200).json(student)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}



const deleteStudent=async(req,res)=>{
    try {
        const student=await Student.findByIdAndUpdate(req.params.id,{is_active:false},{new:true}) 
        if(!student){
            return res.status(404).json({message:"Student not found"})
        }
        res.status(200).json({message:"Student deleted successfully"})
    }
        catch (error) {
        res.status(400).json({message:error.message})
    }
}

module.exports={
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}


    


