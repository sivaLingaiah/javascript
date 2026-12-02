function prepareFood(){
  let isFoodPrepared = true;
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      if(isFoodPrepared)
        resolve("Food is prepared");
      else
        reject("Food is not prepared");
  },3000);
  });
}
function eatFood(next){
  let isEatFood = true;
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      if(isEatFood)
       resolve("Food is eaten");
      else
        reject("Food not eaten");
  },2000);
  });
}
function goToSchool(){
  let isGoToSchool = true;
  return new Promise((resolve,reject)=>{
    setTimeout(() => {
    if(isGoToSchool)
      resolve("Went to school");
    else
      reject("School is closed")
  }, 1500);
  })
  
}
prepareFood().then((value)=>{
  console.log(value);
  return eatFood();
}).then((value)=>{
  console.log(value);
  return goToSchool();
}).then((value)=>{
  console.log(value);
  console.log("All promises resolved");
}).catch((err)=>{
  console.log(err);
}).finally(()=>{
  console.log("all promises resolved or rejected");
});