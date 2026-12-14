function oddOrEven(array) {
   //enter code here
  const checkArray = array.reduce((acc,num)=>{
   return  acc+num
  },0)
  return checkArray%2==0 ? "even" : "odd"
}