function countPositivesSumNegatives(input) {
  
  let count=0;
    let sum=0
     if (!input || input.length === 0) {
        return [];
    }
    for(let i=0;i<input.length;i++){
        if(input[i]<=0){
            sum=sum+input[i]
        }else{
            count++
        }
    }
   return [count,sum]
}