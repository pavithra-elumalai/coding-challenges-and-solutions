function digPow(n, p){
   let str=String(n)
   let sum=0;
  for(let i=0;i<str.length;i++){
    sum = sum+Math.pow(Number(str[i]),p+i)
  }
   return sum % n === 0 ? sum / n : -1;
}