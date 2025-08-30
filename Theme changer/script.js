 const toggle_button =document.getElementById('theme-selector');
 const body = document.body;

body.addEventListener('click', ()=>{
    if(body.classList.contains('light-theme')){
        body.classList.replace('light-theme','dark-theme');
        toggle_button.textContent = "Make it Light";
    }
    else{
        body.classList.replace('dark-theme','light-theme');
        toggle_button.textContent = "Make it Dark";

    }
})
