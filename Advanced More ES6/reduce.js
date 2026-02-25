const numbers = [2,4,6,8,10];

let sum = 0;
for (let num of numbers){
    sum = sum + num;
}
// console.log(sum)
const tottle = numbers.reduce((acc , crrv) => acc + crrv);
console.log(tottle)