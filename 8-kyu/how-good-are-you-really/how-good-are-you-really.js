function betterThanAverage(classPoints, yourPoints) {
  // Your code here
  let sumArray=classPoints.reduce((acc,point)=>{
    return (acc+point)
  },0)/classPoints.length
 if(sumArray<yourPoints){
   return true
 }else{
   return false
 }
}
​