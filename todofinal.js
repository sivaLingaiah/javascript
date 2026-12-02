const myArray = [
  {
    name:"HTML",
    dueDate:"2026-12-12",
  },
  {
    name:"CSS",
    dueDate:"2026-12-12",
  }
];
displayTodos();
function addTodos(){
  const inputElemnt = document.querySelector(".js-input");
  const dateElement = document.querySelector(".js-date");
  const inputValue = inputElemnt.value;
  const dateValue = dateElement.value;
  myArray.push({name:inputValue,dueDate:dateValue});
  console.log(myArray);
  displayTodos();
  inputElemnt.value="";
}
function displayTodos(){
  let todoElements = "";
  for(let i=0;i<myArray.length;i++){
    const item = myArray[i];
    const html = `<p class="js-para">
    ${item.name} ${item.dueDate}
    <button class="js-delet" onclick="
    myArray.splice(${i},1);
    displayTodos();
    ">Delete</button>
    </p>`;
    todoElements = todoElements+html;
  }
  console.log(todoElements);
  document.querySelector(".js-div").innerHTML = todoElements;
}
