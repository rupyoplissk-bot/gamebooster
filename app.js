function boost(){

document.getElementById("status").innerHTML="🚀 Boosting System...";

setTimeout(()=>{
document.getElementById("status").innerHTML="✅ Boost Complete!";
},2000)

}

function detectGame(){

document.getElementById("status").innerHTML="🎮 Game Detected: Mobile Game";

}

function cleanRam(){

document.getElementById("ram").innerHTML="6GB";
document.getElementById("status").innerHTML="🧹 RAM Cleaned";

}

function coolCpu(){

document.getElementById("cpu").innerHTML="38°C";
document.getElementById("status").innerHTML="🌡 CPU Temperature Reduced";

}

setInterval(()=>{

let fps = Math.floor(Math.random()*30)+60
document.getElementById("fps").innerHTML=fps

},2000)
