function howMuchILoveYou(nbPetals) {
    // your code
    let arrayOfPhrases = ["I love you","a little","a lot","passionately","madly","not at all"] 
    if(nbPetals%6===0){
        return arrayOfPhrases[arrayOfPhrases.length-1]
    }else{
        let remainder;
        remainder = (nbPetals%6)-1
        return arrayOfPhrases[remainder]
    }
}
​