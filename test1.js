const diffArr = [5,5];
const myArr = [1,2];
const myFunc = function (myArr) {
  myArr[0] = 9;
  const yetAnotherArr = [1,2,3];
  // alert('oh, hello!');
  return yetAnotherArr;
}

myFunc(diffArr);

console.log(diffArr);
console.log(myArr);

const myNewestArr = myFunc(myArr);

console.log(myNewestArr);