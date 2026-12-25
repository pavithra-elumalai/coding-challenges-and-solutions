function findAverage(array) {
    return array.reduce((acc,arr)=>{
    return acc+arr/array.length
  },0)
}