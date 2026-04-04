const students = [
    {id : 1 ,name : 'durjoy ',marks : 86},
    {id : 2 ,name : 'dubrjoy ',marks : 80},
    {id : 3 ,name : 'purjoy ',marks : 76},
    {id : 4 ,name : 'rurjoy ',marks : 96}
]
const student = students.map(students => students.name)
const goodStudents = students.filter(students => students.marks > 80)
const goodStudent = students.find(students => students.marks > 80)
console.log(goodStudent)