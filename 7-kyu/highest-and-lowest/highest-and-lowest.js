function highAndLow(numbers){
  // ...
  const sortedNumbers = numbers.split(" ")
  const minandmaxNum = [Math.max(...sortedNumbers),Math.min(...sortedNumbers)].join(" ")
  return minandmaxNum
}