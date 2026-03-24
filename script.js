let alumnes = [

{nom:"Jose Pardo", punts:20, nivell:1, tasques:["Matemàtiques","Lectura"], avatar:"🧑‍🎓"},
{nom:"Pau Llauradó", punts:10, nivell:1, tasques:["Ciències"], avatar:"👨‍💻"},
{nom:"Aida Roige", punts:30, nivell:1, tasques:["Història","Anglès"], avatar:"👩‍🎓"},
{nom:"Jaume Ramos", punts:5, nivell:1, tasques:["Matemàtiques"], avatar:"🧑‍🏫"},
{nom:"Jesus Ferré", punts:15, nivell:1, tasques:["Català"], avatar:"👨‍🎓"}

]

let alumneActual = 0

function mostrar(id){

document.querySelectorAll(".pagina").forEach(p=>{
p.style.display="none"
})

document.getElementById(id).style.display="block"

actualitzarPerfil()
actualitzarRanking()

}

function actualitzarPerfil(){

let alumne = alumnes[alumneActual]

document.getElementById("punts").innerText = alumne.punts
document.getElementById("nivell").innerText = alumne.nivell
document.getElementById("avatar").innerText = alumne.avatar

let progres = alumne.punts % 100

document.getElementById("progres").style.width = progres + "%"

let llista = document.getElementById("tasques")
llista.innerHTML=""

alumne.tasques.forEach(t=>{

let li = document.createElement("li")
li.innerText = t
llista.appendChild(li)

})

}

function canviarAlumne(){

alumneActual = document.getElementById("selectorAlumne").value
actualitzarPerfil()

}

function donarPunts(){

let id = document.getElementById("selectorProfessor").value

alumnes[id].punts += 10

if(alumnes[id].punts >= 100){
alumnes[id].nivell += 1
}

alert("S'han donat 10 punts!")

actualitzarPerfil()
actualitzarRanking()

}

function afegirTasca(){

let id = document.getElementById("selectorProfessor").value

alumnes[id].tasques.push("Nova tasca")

alert("Tasca afegida!")

actualitzarPerfil()

}

function canviar(cost){

let alumne = alumnes[alumneActual]

if(alumne.punts >= cost){

alumne.punts -= cost

alert("Recompensa aconseguida!")

}else{

alert("No tens prou punts!")

}

actualitzarPerfil()

}

function actualitzarRanking(){

let ranking = [...alumnes]

ranking.sort((a,b)=>b.punts-a.punts)

let llista = document.getElementById("rankingLlista")

llista.innerHTML=""

ranking.forEach(a=>{

let li = document.createElement("li")

li.innerText = a.nom + " - " + a.punts + " punts"

llista.appendChild(li)

})

}

mostrar("inici")
