const {addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent}=require("../controller/student")

const router=require("express").Router()

router.post("/",addStudent)
router.post("/",getStudents)
router.post("/:id",getStudentById)
router.post("/:id",updateStudent)
router.post("/:id",deleteStudent)


module.exports=router