//=================LOCAL STORAGE ===============

let search = JSON.parse(localStorage.getItem("name")) || [];

//=============DOM PART ============

const name = document.querySelector("#name");
const btn = document.querySelector("#btn");
const list = document.querySelector("#list");

//================BUTTON LIST==========

btn.addEventListener("click", function (){

    const names = name.value.toUpperCase();

    if(names === ""){
        alert("please Enter a Task");
        return;
    }

     search.push(names);

     localStorage.setItem("name", JSON.stringify(search));
     
     name.value = "";

     render();
     
});

//==================RENDER=============

function render(){

    list.innerHTML = "";

    search.forEach(function (item, index){

        const li =  document.createElement("li");
        li.textContent  = item;

       const delbtn = document.createElement("button");
       delbtn.textContent = "DELETE";

       delbtn.addEventListener("click" , function(){
          
        search.splice(index, 1);

        localStorage.setItem("name", JSON.stringify(search));

        render();
       })
 
         list.appendChild(li);
        li.appendChild(delbtn);

    })
};

//=================ENTER KEY==========

name.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        btn.click();
    };
});

//===============LIST TOGGLE==========

list.addEventListener("click", function (e){

     if(e.target.tagName === "LI"){
        e.target.classList.toggle("complete");
        alert("!RAZIANSARI!");
     };
});

//=================INTIAL LOAD===========

render();