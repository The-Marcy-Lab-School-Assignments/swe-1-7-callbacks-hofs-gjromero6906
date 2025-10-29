// Create callback functions for Higher-Order Functions:
const logEachValue = (values) => { 
  values.forEach((value,i) =>  console.log(`Value: ${values[i]}, index: ${i}.`));
  // for(let i = 0; i < values.length; i++) {
  //   console.log(`Value: ${values[i]}, index: ${i}.`);
  // }
  //original forloop in comments
};

const makePeopleHappy = (people) => {
  people.forEach(peep => peep.isHappy =true);
  // for(let i = 0; i < people.length; i++){
  //   people[i].isHappy = true;
  // }
 };

const getEvenNumbers = (nums) => { 
  return nums.filter(num =>num % 2 === 0);
  // let evenNums = [];
  // for(let i = 0 ; i < nums.length ; i++){
  //   if(nums[i] % 2 === 0){
  //     evenNums.push(nums[i]);
  //   }
  // }
  // return evenNums;
};

const doubleEveryNumber = (nums) => {
  return nums.map(num => num *2);
  // let doubledNums = [];
  // for (let i = 0; i < nums.length; i++){
  //   doubledNums.push(nums[i]*2);
  // }
  // return doubledNums;
};

const convertToBooleans = (values) => { 
  return values.map(value =>value?true:false);
  // let trueOrFalse =[];
  // for (let i = 0; i < values.length; i++){
  //   if (values[i]){
  //     trueOrFalse.push(true);
  //   }else{
  //     trueOrFalse.push(false);
  //   }
  // }
  // return trueOrFalse;
};

// Create your own Higher Order Functions:
const myForEach = (array,callback) => {
  return array.forEach(current => callback(current));
  // for(let i = 0; i < array.length; i++){
  //   callback(array[i]);
  // }
 };

const myMap = (array,transform) => {
  return array.map(value => transform(value));
  // let newArry = [];
  // for(let i = 0; i < array.length; i++){
  //   let temp = transform(array[i]);
  //   newArry.push(temp);
  // }
  // return newArry;
 };

const myFilter = (array,test) => { 
  return array.filter(value => test(value));
  // let newArry = [];
  // for(let i = 0; i < array.length; i++){
  //   if(test(array[i])){
  //     newArry.push(array[i]);
  //   }
  // }
  // return newArry;
};

const myFind = (array,test) => {
  return array.find(value => test(value));
  // for(let i = 0; i < array.length; i++){
  //   if(test(array[i])){
  //     return array[i];
  //   }
  // }
 };

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
