function getSum(a, b)
{
   //Good luck!
    let sum=0;
  for(let i=Math.min(a,b);i<=Math.max(a,b);i++){
    sum = sum + i;
  }
  return sum
}