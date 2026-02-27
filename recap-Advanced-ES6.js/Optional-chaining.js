const personalInfo = {
    name : 'Durjoy Chandra Barman',
    DeptName : 'Computer',
    'home-address' : 'panchagarh',
    family : {
        fatherName : 'Nilkantha',
        motherInfo : {
            name : 'kalpana'
        }
    }

}

const family = personalInfo.family;
// const motherName = personalInfo.family.motherInfo;
const motherName = personalInfo.family.motherInfo?.age;

console.log(motherName)