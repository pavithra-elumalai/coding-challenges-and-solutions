function findShort(s){
   const convertArray = s.split(" ")
    let minLetter=convertArray[0].length;
      for (let i = 0; i < convertArray.length; i++) {
        if (minLetter > convertArray[i].length) {
            minLetter = convertArray[i].length;
        }
    }
​
    return minLetter;
}