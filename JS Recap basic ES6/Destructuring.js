const product = { name : ' Phone', brand : 'Redmi', price :22000}
// const price = product.price;
// console.log(Phone)
const {name} = product;
console.log(name)

const {subject , brandName ,nedPrice} = { subject : ' Phone', brandName : 'Redmi', nedPrice :22000};
console.log(subject,brandName,nedPrice)

const {sub:bisoy , bName:mobileName ,taka} = { sub : ' Phone', bName : 'Redmi', taka :22000};
// console.log(subject,brandName,nedPrice)
console.log(bisoy,mobileName)


const numbers = [1,2,3,4,5,6,7,8];
const [first,secound,third,fourth,five] = numbers;
console.log(five,first,secound,third,five)