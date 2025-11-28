
let count=0;
document.getElementById("increase").addEventListener("click",function(){
    document.getElementById("value").innerText=count++;
});
document.getElementById("decrease").addEventListener("click",function(){
  document.getElementById("value").innerText=count--;
});
document.getElementById("reset").addEventListener("click",function(){
 document.getElementById("value").innerText=count=0;
});