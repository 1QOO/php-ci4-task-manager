import getTask from "./modules/getTask.js";

window.document.addEventListener("DOMContentLoaded",()=>{
    document.getElementsByTagName("form")[0].addEventListener("submit",e=>e.preventDefault());

    getTask();
})