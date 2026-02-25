const number = [1 ,3, 4, 5, 76,   34, 3, ]
console.log(...number)

console.log(Math.max(...number))

const first = [ 2,4 ,5, 9 ,]
const secound = [ ...first];
secound.push(24);
console.log(first)
console.log(secound)

const about = {
    name : 'durjoy',
    age :20
}
const employe = { status:'web dev', ...about}
console.log(employe)