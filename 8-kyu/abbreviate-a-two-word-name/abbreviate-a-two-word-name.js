function abbrevName(name){
 let str = name.split(" ")
    return str.map(word=>word.slice(0,1)).join(".").toUpperCase()
}