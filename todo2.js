const myArray = ["html","css"];
displayTodos();
function addTodos(){
  const inputElemnt = document.querySelector(".js-input");
  const inputValue = inputElemnt.value;
  myArray.push(inputValue);
  console.log(myArray);
  displayTodos();
  inputElemnt.value="";
}
function displayTodos(){
  let todoElements = "";
  for(let i=0;i<myArray.length;i++){
    const item = myArray[i];
    const html = `<p>${item}</p>`;
    todoElements = todoElements+html;
  }
  console.log(todoElements);
  document.querySelector(".js-div").innerHTML = todoElements;
}
