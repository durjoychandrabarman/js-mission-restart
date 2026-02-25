const about = {
    name : 'Durjoy',
    Dept : 'computer',
    Age : 20,
    status : 'student'
}

for (const key in about){
    const values = about[key]
    console.log(key,values);
}