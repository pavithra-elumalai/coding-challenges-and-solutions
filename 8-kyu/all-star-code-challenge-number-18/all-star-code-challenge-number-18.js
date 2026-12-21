function strCount(str, letter){  
  //code here
   const strArr = str.toLowerCase().split("")
   let count=0;
   for(i=0;i<strArr.length;i++){
     if(strArr[i]==letter){
       count++
     }
   }
  return count
}