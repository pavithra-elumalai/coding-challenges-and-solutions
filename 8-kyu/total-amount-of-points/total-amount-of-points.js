function points(games) {
   return games.reduce((acc,item)=>{
     const [x,y] = item.split(":")
     return acc+(x>y?3:x===y?1:0)
   },0)
}