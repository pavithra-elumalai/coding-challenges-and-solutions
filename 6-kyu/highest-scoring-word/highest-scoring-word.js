function high(x){
 let newArray=x.split(" ")
         let highestScore=0;
        let highestWord="";
     for(let i=0;i<newArray.length;i++){
     let score=0;
      
          for(let j=0;j<newArray[i].length;j++){
              score = score + newArray[i][j].charCodeAt(0)-96
          } 
      
        if(score>highestScore){
          highestScore=score;
          highestWord=newArray[i]
        }
     }
       return highestWord
    
}