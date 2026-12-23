function solution(str, ending){
  if(ending.length===0){
    return true
  }
  let checkStr = str.slice(-ending.length)
  return checkStr==ending ? true : false
}