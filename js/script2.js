const numero1 =document.getElementById("numero1")
const numero2= document.getElementById("numero2")
const resultado=document.getElementById("resultado")

function suamar(){
	var n1=parseFloat(numero1.value)
	var n2 =parseFloat(numero2.value)
	var suma= n1+n2
	console.log("la suma es: "+suma)
	resultado.innerHTML="la suma es: "+suma

}

numero1.addEventListener("input", suamar)
numero2.addEventListener("input", suamar)