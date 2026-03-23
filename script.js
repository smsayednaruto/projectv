//! Array In JavaScript

const testArray = ['Sanaullah', 'Sabbir', 'Ms', 18, 'Barisal']
testArray[4] = 'Bakergonj';
console.log(testArray);

//*Add First
testArray.unshift('Name')
console.log(testArray);

//*Remove First
testArray.shift()
console.log(testArray);

//*Acess Last Item
console.log(testArray[testArray.length - 1]);

//*Add last Item
testArray.push('JavaScript')
console.log(testArray);

//Remove Last Item
testArray.pop()
console.log(testArray);