let ampm=document.getElementById("ampm");

function displaytime(){
    let datetime=new Date();
    let hours=datetime.getHours();
    let mins=padzero(datetime.getMinutes());
    let sec=padzero(datetime.getSeconds());
    if (hours>12){
        hours=hours-12;
        ampm.innerHTML="PM";
    }
    document.getElementById("hours").innerHTML=padzero(hours);
    document.getElementById("mins").innerHTML=mins;
    document.getElementById("secs").innerHTML=sec;
}
setInterval(displaytime,500);
function padzero(num){
    if (num<10){
        return "0"+String(num);
    }
    else{
        return num;
    }
}
displaytime()


