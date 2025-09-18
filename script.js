let textarea = document.querySelector("textarea");
let count = document.querySelector(".count");
let main = document.querySelector(".main");
textarea.addEventListener("input",(event)=>{
    let eventData = event.target.value.length; 
    count.textContent = eventData;
    if(count.textContent>=250){
        main.classList.add("afterlimit")
        textarea.classList.add("afterlimit")
    }else{
        main.classList.remove("afterlimit")
        textarea.classList.remove("afterlimit")

    }
})