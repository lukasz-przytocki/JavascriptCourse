var headingText = document.getElementById("heading")
console.log(headingText)

var paragraphText = document.getElementsByClassName("content")[1]
console.log(paragraphText)

var heading2Text = document.getElementsByTagName("h2")[0]
console.log(heading2Text)

var h1Text = document.getElementById("heading").firstChild
console.log(h1Text)

var sibling = document.getElementById("heading").sibling
console.log(sibling)

var parent = document.getElementById("heading").parentNode
console.log(parent)

//########################################

document.getElementById("heading").innerHTML = "This is a Heading"

document.getElementById("logo").alt = "bug"

//#######################################

var p = document.createElement("p")
var pText = document.createTextNode("New Paragraph")
p.append(pText)
// document.getElementById("main").appendChild(p)

var heading = document.getElementById("heading")
document.getElementById("main").insertBefore(p,heading)

var logo = document.getElementById("logo")
document.getElementById("main").removeChild(logo)

//###############################################

document.getElementById("heading").style.color = "blue"
document.getElementById("main").style.border = "1px black solid"

// Finding Elements

// var headingText = document.getElementById("heading")
// console.log(headingText)

// var paragraphText = document.getElementsByClassName("content")[1]
// console.log(paragraphText)

// var heading2Text = document.getElementsByTagName("h2")[0]
// console.log(heading2Text)



// console.log(document.body)
// console.log(document.URL)
// console.log(document.title)
// console.log(document.head)


// Relationships


