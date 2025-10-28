// Create callback functions for Higher-Order Functions:
const logEachValue = (values) => { 
  for(let i = 0; i < values.length; i++) {
    console.log(`Value: ${values[i]}, index: ${i}.`);
  }
};

const makePeopleHappy = (people) => {
  for(let i = 0; i < people.length; i++){
    people[i].isHappy = true;
  }
 };

const getEvenNumbers = (nums) => { 
  let evenNums = [];
  for(let i = 0 ; i < nums.length ; i++){
    if(nums[i] % 2 === 0){
      evenNums.push(nums[i]);
    }
  }
  return evenNums;
};

const doubleEveryNumber = (nums) => {
  let doubledNums = [];
  for (let i = 0; i < nums.length; i++){
    doubledNums.push(nums[i]*2);
  }
  return doubledNums;
};

const convertToBooleans = (values) => { 
  let trueOrFalse =[];
  for (let i = 0; i < values.length; i++){
    if (values[i]){
      trueOrFalse.push(true);
    }else{
      trueOrFalse.push(false);
    }
  }
  return trueOrFalse;
};

// Create your own Higher Order Functions:
const myForEach = (array,callback) => {
  for(let i = 0; i < array.length; i++){
    callback(array[i]);
  }
 };

const myMap = (array,transform) => {
  let newArry = [];
  for(let i = 0; i < array.length; i++){
    let temp = transform(array[i]);
    newArry.push(temp);
  }
  return newArry;
 };

const myFilter = (array,test) => { 
  let newArry = [];
  for(let i = 0; i < array.length; i++){
    if(test(array[i])){
      newArry.push(array[i]);
    }
  }
  return newArry;
};

const myFind = (array,test) => {
  for(let i = 0; i < array.length; i++){
    if(test(array[i])){
      return array[i];
    }
  }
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
