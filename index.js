const inputBox = document.querySelector('#input-box')
const listContainer = document.querySelector('#list-container')

function addTask() {
  if(inputBox.value === ''){
    alert("You must write something!") //when the input is empty
  } else {
    let li = document.createElement("li") //create a new list item
    li.innerHTML = inputBox.value; //its adds what the user typed in the li
    listContainer.appendChild(li);//takes the new <li> and puts inside the <ul>. you can now see it on the page
    let span = document.createElement("span")
    span.innerHTML = "\u00d7" //adds a cross icon in the span tag
    li.appendChild(span);
  } inputBox.value=''; //to delete after button is clicked
  savaData();
}

listContainer.addEventListener('click', function(e){
  if(e.target.tagName === "LI"){ //if we click li
    e.target.classList.toggle("checked"); //it adds checked classname and if not it would remove it
    savaData()
  } else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove(); //if we click on span it would remove the task element so the li would be deleted.
  }
    savaData()
}, false);

function savaData(){
  localStorage.setItem("data", listContainer.innerHTML) //it would save whatever content is inside our data
}

//now we want the result to be displayed
function showTask(){
  listContainer.innerHTML = localStorage.getItem("data")
}
showTask()