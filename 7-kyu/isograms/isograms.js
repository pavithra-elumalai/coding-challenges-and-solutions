function isIsogram(str){
  let lowerString = str.toLowerCase();
    
    return lowerString.split("").filter((char,index)=>lowerString.indexOf(char)!==index).length == 0
}