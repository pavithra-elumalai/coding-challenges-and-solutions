function lovefunc(flower1, flower2){
  // moment of truth
   if(flower1==0 && flower2==0){
    return false
  }
  return (flower1+flower2)%2!=0
}