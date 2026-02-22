function btnPressed(){
    console.log("Button was pressed")
    document.getElementById("p1").innerHTML="Button 1 Pressed"
}

function txtTyped(){
    console.log("Text typed")

    if (document.getElementById("i1").value == "ala"){
        document.getElementById("p2").innerHTML = "Valid password"
    }else{
        document.getElementById("p2").innerHTML = "Invalid password"
    }

}

document.getElementById("b2").addEventListener("click",btn2pressed)
function btn2pressed(){
    console.log("Button 2 was pressed")
    document.getElementById("p3").innerHTML = "Button 2 pressed"
}

document.getElementById("i2").addEventListener("change", txt2Type)

function txt2Type(){
    console.log("Text typed")

    if (document.getElementById("i2").value == "ala"){
        document.getElementById("p4").innerHTML = "Valid password"
    }else{
        document.getElementById("p4").innerHTML = "Invalid password"
    }
}

document.getElementById("p4").addEventListener("mouseover", mouse)

function mouse(){
    document.getElementById("p4").innerHTML = "You have been moused!"
}