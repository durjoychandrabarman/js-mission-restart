const about = {
    name : 'Durjoy',
    Dept : 'computer',
    Age : 20,
    status : 'student'
}
Object.freeze(about)

delete about.status;

about.Age = 22;
about.Dept = 'cst'
console.log(about)
