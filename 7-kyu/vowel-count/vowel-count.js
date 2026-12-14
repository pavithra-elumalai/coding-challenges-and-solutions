function getCount(str) {
 const checkStr = str.match(/[aeiou]/g)
  return checkStr?.length>0 ? checkStr.length : 0 
}