//1
function btnPressed(){
    document.getElementById("p1").innerHTML = "Button 1 was clicked"
    alert("Button 1 was clicked!")
}

//2
function txtTyped(){
    var typedText = document.getElementById("i1").value
    document.getElementById("p2").innerHTML = "Character typed: "+ typedText.length
}

//3
document.getElementById("b2").addEventListener("click",btn2pressed)
function btn2pressed() {
    document.getElementById("p3").innerHTML = ""
}


//4
document.getElementById("i2").addEventListener("change", changeFont)
function changeFont(){
    var typedText = document.getElementById("i2").value
    document.getElementById("p4").style.fontSize = typedText.length + "px"
}