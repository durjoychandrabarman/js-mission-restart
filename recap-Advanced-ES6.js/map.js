const number = [2,4,6,8,10];
const duble = [ ];
for (const num of number){
    const newNumber = num * num;
    duble.push(newNumber)
}
// console.log(duble);

const digunIt = x => x * 2;
const duobleIt = number.map( digunIt);
const squre = number.map(n => n*n);
// console.log(squre)
// console.log(duobleIt);

const friends = [ 'durjoy' ,'chandra' ,'barman', 'pradumnna']

const nameLength = friends.map(name => name.length );
const fristLetter  = friends.map(name => name[0] );
// console.log(nameLength)
// console.log(fristLetter)

const multi = number.map((name , index ) => {
    console.log(name , index)
    return name*index;
})

console.log(multi)



