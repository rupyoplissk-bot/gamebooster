function show(id){

document.querySelectorAll(".screen").forEach(s=>{
s.classList.remove("active")
})

document.getElementById(id).classList.add("active")

}


function openGames(){

show("games")

}


function selectGame(game){

document.getElementById("gameTitle").innerText=game

generateStats()

show("boost")

}


function generateStats(){

document.getElementById("ping").innerText=Math.floor(Math.random()*20)+" ms"
document.getElementById("fpsValue").innerText=Math.floor(Math.random()*60)+60
document.getElementById("battery").innerText=Math.floor(Math.random()*50)+50+"%"
document.getElementById("temp").innerText=Math.floor(Math.random()*10)+40+"°C"

}


function startBoost(){

show("loading")

setTimeout(()=>{
show("pro")
},3000)

}


document.getElementById("mode").addEventListener("change",function(){

let text=document.getElementById("modeText")

if(this.checked){
text.innerText="Pro Mode ON"
}else{
text.innerText="Pro Mode OFF"
}

})