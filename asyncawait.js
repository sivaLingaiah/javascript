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
async function asyncawaitFun(){
  try{
  const food = await prepareFood();
  console.log(food);

  const eat = await eatFood();
  console.log(eat);

  const goschool = await goToSchool();
  console.log(goschool);
  }catch(err){
    console.log(err);
  }finally{
    console.log("all promises are resolved");
  }
}
asyncawaitFun();