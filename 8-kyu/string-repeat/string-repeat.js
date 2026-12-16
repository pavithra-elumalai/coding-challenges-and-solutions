function repeatStr (n, s) {
   if(n==0 || (n==0&&s=="")){
    return ""
  }else{
    return s.repeat(n)
  }
}