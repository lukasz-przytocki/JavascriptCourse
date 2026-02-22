var firstNumber = 1
var secondNumber = 0.11

var first = "farm"
var second = "chicken"
var third = "corn"

"In a " + first + " not so far away," + second + " saw that there was no " + third + "."

"In a farm not so far away, chicken saw that there was no corn."

if (1 == 1) {
    console.log("Hello")
}

console.error(Hello);

var nam1e = prompt("What is your name")
if (nam1e == "Lukasz") {
    console.log("Hello Lukasz")
} else {
    console.log("Hello stranger")
}

var gift = prompt("What is the best present for my wife?")
if (gift == "roses") {
    console.log(gift + " smells and look nice")
} else if (gift == "jewelry") {
    console.log(gift + " is perfect but may cost a bit")
} else if (gift == "card") {
    console.log(gift + " is easy but won't do great effect")
} else if (gift == "money") {
    console.log(gift + " is not nice!")
} else if (gift == "candy") {
    console.log(gift + " is good but won't last long")
} else if (gift == "electronics") {
    console.log(gift + " is functional")
} else if (gift == "books") {
    console.log(gift + " is good if you know which to buy")
} else if (gift == "puppy") {
    console.log(gift + " is sweet but may bring a lot of problems")
} else {
    console.log(gift + " is also good idea")
}

var container = ["blue", "read", "yellow", "brown"]
container.splice

container.slice(1)

var books = []
var answer

answer = prompt("What is your first favorite book?")
books.push(answer)

answer = prompt("What is your second favorite book?")
books.push(answer)

answer = prompt("What is your third favorite book?")
books.push(answer)

answer = prompt("What is your forth favorite book?")
books.push(answer)

answer = prompt("What is your fifth favorite book?")
books.push(answer)

answer = prompt("What is your six favorite book?")
books.unshift(answer)

books.pop()
console.log(books)

//########################################

var stars = ""

for (var i = 0; i < 5; i++) {
    for (var k = 0; k < 5; k++) {
        stars = stars + "*"
    }
    stars = stars + "\n"
}
console.log(stars)

//########################################

var triangle = ""

for (var i = 0; i < 5; i++) {
    for (var k = 0; k <= i; k++) {
        triangle = triangle + "*"
    }
    triangle = triangle + "\n"
}
console.log(triangle)

var i = 0;
while (i < 5) {
    console.log(i)
    i++
}

array.forEach(element => {
    do {

    } while (condition);
});



var favColor = "red"

if (favColor == "blue") {

    console.log("Violets are blue")

} else if (favColor == "red") {

    console.log("Roses are red")

} else {

    console.log("Sugar is sweet")

}

//##################################################

var favColor = "red"
switch (favColor) {
    case "blue":
        console.log("Violets are blue")
        break
    case "red":
        console.log("Roses are red")
        break
    default:
        console.log("Sugar is sweet")
}

const message = function () {
    console.log("Hello there!")
}

function message2() {
    console.log("Hello")
}

message();

//#####################################################################

var userAmount = prompt("The cost of sunglesses is $20, please pass amount")

function calculate(userAmount) {
    if (userAmount == 20) {
        return console.log("There is no change")
    } else if (userAmount > 20) {
        return console.log("This is your change: " + (userAmount - 20))
    } else {
        return console.log("Your value is to small by: " + (20 - userAmount))
    }
}

console.log(calculate(userAmount))

//##########################################################################



function varScoping() {
    var x = 1;

    if (true) {
        var x = 2;
        console.log(x); // will print 2
    }

    console.log(x); // will print 2
}

function letScoping() {
    let x = 1;

    if (true) {
        let x = 2;
        console.log(x); // will print 2
    }

    console.log(x); // will print 1
}


let person = {
    firstName: "Lukasz",
    lastName: "Prz",
    favColor: "yellow",
    isMarried: false,
    children: ["child1", "child2"],
    cars: {
        brand: "Kia",
        color: "silver"
    }
}

var library = {
    book: "JavaScript is fun",
    checkout: function () {
        console.log("You have checked out the book " + this.book)
    },
    checkIn: function (number) {
        console.log("You have checked in " + number + " books.")
    }
}

//##################################################################

var restaurantMenu = {
    name: "Coco",
    menu: {
        pizza: 5,
        pasta: 7,
        burger: 4,
        crab: 10,
        steak: 9
    }
}

function introduceMenu() {
    return "Coco restaurant menu: \n" + "Pizza $" + restaurantMenu.menu.pizza + "\n" + "Pasta $" + restaurantMenu.menu.pasta +
        "\n" + "Burger $" + restaurantMenu.menu.burger + "\n" + "Crab $" + restaurantMenu.menu.crab +
        "\n" + "Steak $" + restaurantMenu.menu.pasta
}

alert(introduceMenu())

var order = prompt("Which meal would like to order?")
alert("Selected: " + order.toLowerCase())

//############################################################################################

var answer;
var restaurant = {
    name: "Fat John",
    items: [
        {
            itemName: "Pizza",
            itemPrize: 10
        },
        {
            itemName: "Pasta",
            prize: 8
        },
        {
            itemName: "Burger",
            itemPrize: 4
        },
        {
            itemName: "Crab",
            itemPrize: 12
        },
        {
            itemName: "Steak",
            itemPrize: 9
        }
    ],
    listMenuItems: function () {
        var menuList = ""
        for (let i=0; i <= 4; i++) {
            menuList += i + ". " + this.items[i].itemName + " - $" + this.items[i].itemPrize + "\n"
        }
        alert(menuList)

        answer = prompt("Which item wold like to order? Select number")
    },
    selectItem: function(number){
        alert(this.items[number].itemName)
    }
}
restaurant.listMenuItems()
restaurant.selectItem(answer)
