function findAverage(array) {
  // your code here
   let arrayOfLength = array.length
  return array.reduce((acc,arr)=>{
    return acc+arr/arrayOfLength
  },0)
}