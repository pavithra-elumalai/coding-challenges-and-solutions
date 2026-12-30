function squareDigits(num){
 let numToArray=num.toString().split("")
  let result = numToArray.map(num => num * num);
  return Number(result.join(""));
}