document.addEventListener("keydown" , function(e){
    let key = document.querySelector(`[data-key="${e.key.toLowerCase()}"]`);
    
    if(key){
        key.classList.add("active");
    }});
    
document.addEventListener("keyup" , function(e){
    let key = document.querySelector(`[data-key="${e.key.toLowerCase()}"]`);
    
    if(key){
        key.classList.remove("active");
    }});
    