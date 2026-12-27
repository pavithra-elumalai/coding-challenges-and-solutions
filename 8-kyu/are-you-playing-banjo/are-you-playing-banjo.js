function areYouPlayingBanjo(name) {
  const firstLetter=name.toLowerCase().split("")
  if(firstLetter[0]=='r'){
    return `${name} plays banjo`
  }else{
    return `${name} does not play banjo`
  }
}