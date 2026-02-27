const personalInfo = {
    name : 'Durjoy Chandra Barman',
    DeptName : 'Computer',
    'home-address' : 'panchagarh',
    family : {
        fatherName : 'Nilkantha',
        motherInfo : {
            name : 'kalpane'
        }
    }

}

const name = personalInfo.name;
// console.log(name)
const homeAddress = personalInfo['home-address'];

console.log(homeAddress)