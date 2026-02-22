//JSON path

var school = {
    "name": "Learning",
    "classes": [
        {
            "title": "Cooking is fun",
            "teacher": "Mr. Jones",
            "courseId": "A123",
            "credits": 3
        },
        {
            "title": "Salads for people",
            "teacher": "Mr. Cha",
            "courseId": "B234",
            "credits": 4
        },

        {
            "title": "Soup for your belly",
            "teacher": "Adam Smitch",
            "courseId": "C432",
            "credits": 1
        }
    ]
}


json.abilities
json.base_experience
json.height
json.held_items[0].item.name
json.sprites
json.stats[5].stat.name
json.types[0].slot
json.weight
json.moves[0].version_group_details

var sentence = "I say hello and you say hello"
sentence.length
sentence.indexOf("e")
sentence.lastIndexOf("hello")
sentence.search("hello")
sentence.slice(2, 8)
sentence.substring(2, 9)

var str = "I have turkey for lunch and turkey for dinner "
var lunch = str.replace("turkey", "pasta")
var lunch = str.replace(/Turkey/i, "pasta")
console.log(lunch) //I have pasta for lunch and turkey for dinner
var lunch = str.replace(/turkey/g, "pasta") //-->I have turkey for lunch and turkey for dinner
var lunch = str.replace(/turkey/gi, "pasta") //-->I have turkey for lunch and turkey for dinner

sentence.toLowerCase()
sentence.toUpperCase()
seentence.trim()

var strr = "1,2,3,4,5"
var arr = strr.split(",") // -> [ "1","2","3","4","5" ]


Number("5")
parseInt("5")
parseFloat("4.5")


let num = 123
num.toString()

let exp = 4.5623
console.log(exp.toExponential(4))
exp.toFixed(2) //--> 4.56
exp.toPrecision(2) //-> 4.5

"string" / 5 //--> NaN, Not a Number

Math.PI
Math.ceil(2.1) // 3
Math.floor(2.6) //2

Math.random(1, 10)

function randomNumberGenerator(min, max) {
    return Math.floor(Math.random() * max) + min
}

//################################3

var arr = [1, 2, 3, 4, 5]
arr.length

//################################

var strArr = ["How", "are", "you?"]
strArr.toString() // "How,are,you"
strArr.join(" ") // "How are you"

//###########################

var arr1 = [1, 2, 3, 4]
var arr2 = [5, 6, 7, 8]
var arr3 = [9, 10]
console.log(arr1.concat(arr2, arr3))

arr1.sort()
arr2.reverse()
//################################

var num2 = [25, 5, 100]
num2.sort(function (a, b) { return a - b }) //-> [5, 25, 100]
num2.sort(function (a, b) { return b - a }) //-> [100, 25, 5]

//#####################################

var num3 = [1, 2, 3, 4, 5]
function funky(value, index, array){
     console.log(value + "\n")
}
num3.forEach(funky)

//############################################

const numbers = [65, 44, 12, 4];
numbers.forEach(myFunction);

function myFunction(item) {
  console.log(item) // return values
}

//###############################################

const numberss = [65, 44, 12, 4];
const newArr = numberss.map(myFunction)

function myFunction(num) {
  console.log(num) //return array
}

//################################################

var num4 = [1,5, 10, 12, 15]
console.log(num4.filter(isEven))

function isEven(value, index, array){
    return value %2 == 0
}

//##################################################

var newDate = new Date()
newDate.getFullYear()
newDate.getMonth()
newDate.getHours()
newDate.getMinutes()

newDate.setFullYear()
newDate.setMonth()
newDate.setHours()

