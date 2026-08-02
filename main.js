let start=document.getElementById('start')
let moon=document.getElementById('moon')
let mountain1=document.getElementById('mountain1')
let mountain2=document.getElementById('mountain2')
let river=document.getElementById('river')
let boat=document.getElementById('boat')



window.onscroll=function(){
    let value=scrollY;
start.style.left=value +"px";
moon.style.top=value *3 +"px";
mountain1.style.top=value *2 +"px";
mountain2.style.top=value *1.5+"px";
river.style.top=value +"px";
boat.style.top=value +"px";
boat.style.left=value *3 +"px";


if(screenX >= 226){
    document.querySelector(' .main ').style.background=' linear-gradient(#37681,#10001f)'
}
}