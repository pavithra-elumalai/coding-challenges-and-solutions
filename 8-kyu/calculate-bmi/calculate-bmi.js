function bmi(weight, height) {
  const checkBMI = weight / height ** 2;
  if(checkBMI <= 18.5){
    return "Underweight"
  }else if(checkBMI <= 25.0){
    return "Normal"
  }else if(checkBMI <= 30){
    return "Overweight"
  }else{
    return "Obese"
  }
}