const numbers = [2,4,6,8,10];
const twoTimes = [];
for (let num of numbers){
    const result = num *2;
    twoTimes.push(result);
}
// console.log(twoTimes)
// 📌 Example
const fourTims = x => x*4;
const fourDuble = numbers.map(fourTims);
// console.log(fourDuble)
// 📌 Example
const squre = numbers.map(x => x*x)
// console.log(squre)

const friends = ['durjoy','pradumnna','bijoy','papai']

const length = friends.map(num => num.length)
// console.log(length)
const firstLatter = friends.map(n => n[0].toUpperCase())
// console.log(firstLatter)

const index = friends.map((a,index)=>{
    return index;
})
// console.log(index)

const indexOne = numbers.map((n,index) =>{
    return n*index;
})
console.log(indexOne)