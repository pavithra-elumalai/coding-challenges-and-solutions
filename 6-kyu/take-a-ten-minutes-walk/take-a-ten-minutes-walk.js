function isValidWalk(walk) {
  
    
  let northCount = walk?.filter(w=>w=='n').length
 let southCount = walk?.filter(w=>w=='s').length
 let eastCount = walk?.filter(w=>w=='e').length
 let westCount = walk?.filter(w=>w=='w').length
    
 return walk.length === 10 &&
       northCount === southCount &&
       eastCount === westCount;
}