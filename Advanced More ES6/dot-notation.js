const personalInfo = {
    name : 'Durjoy',
    Dept : 'Computer',
    age  : 20,
    'is-student':true,
    Family :{
        Father: {
            name : 'Nilkantha',
            Age  : 45,
            Status :{
                married : true,
                wifeName: 'Kalpana Rani'
            }
        },
        mather :{
            name : 'kalpane rani',
            age  : 40,
            status : {
                married : true,
                HusbandName : 'Nilkantha'
            }
        }
    }
}
console.log(personalInfo["is-student"])
// console.log(personalInfo)
// console.log(personalInfo.Family.Father.Status.wifeName)
// console.log(personalInfo.Family.status?.wife)