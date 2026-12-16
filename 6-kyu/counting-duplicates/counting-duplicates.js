function duplicateCount(text){
   const freq = new Map();
  let count=0;
     text = text.toLowerCase();
  for(let char of text){
    freq.set(char,(freq.get(char) || 0)+1)
  }
  for(let [char,value] of freq){
    if(value>1){
      count++;
    }
  }
  return count
}