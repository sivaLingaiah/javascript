const myArray = [];
function addTodos(){
  const inputElemnt = document.querySelector(".js-input");
  const inputValue = inputElemnt.value;
  myArray.push(inputValue);
  console.log(myArray);
  inputElemnt.value="";
}