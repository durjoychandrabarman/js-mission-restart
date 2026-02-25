const students = [
    {id : 1, name : 'Durjoy' , marks : 86},
    {id : 2, name : 'Pradumnana' , marks : 96},
    {id : 3, name : 'Bijoy' , marks : 60},
    {id : 4, name : 'om' , marks : 80}
]

const name = students.map(student => student.name)
const marks = students.map(x => x.marks)
console.log(marks)
console.log(name)


const goodStudents = students.filter(student => student.marks > 80)
console.log(goodStudents)

const goodStudent = students.find(student => student.marks > 80)
console.log(goodStudent)