
let screen = document.querySelector("#screen")
let ac = document.querySelector("#ac")
let c = document.querySelector("#c")
let minus = document.querySelector("#minus")
let seven = document.querySelector("#seven")
let eight = document.querySelector("#eight")
let nine = document.querySelector("#nine")
let divison = document.querySelector("#divison")
let multiply = document.querySelector("#multiply")
let four = document.querySelector("#four")
let five = document.querySelector("#five")
let six = document.querySelector("#six")
let plus = document.querySelector("#plus")
let one = document.querySelector("#one")
let two = document.querySelector("#two")
let three = document.querySelector("#three")
let twoZiro = document.querySelector("#twoZiro")
let zero = document.querySelector("#zero")
let dot = document.querySelector("#dot")
let equal = document.querySelector("#equal")

one.addEventListener("click",function(){
    screen.innerHTML += 1
})

two.addEventListener("click",function(){
    screen.innerHTML += 2
})

three.addEventListener("click",function(){
    screen.innerHTML += 3
})

four.addEventListener("click",function(){
    screen.innerHTML += 4
})

five.addEventListener("click",function(){
    screen.innerHTML += 5
})

six.addEventListener("click",function(){
    screen.innerHTML += 6
})

seven.addEventListener("click",function(){
    screen.innerHTML += 7
})

eight.addEventListener("click",function(){
    screen.innerHTML += 8
})

nine.addEventListener("click",function(){
    screen.innerHTML += 9
})

twoZiro.addEventListener("click",function(){
    screen.innerHTML += 0,0
})

zero.addEventListener("click",function(){
    screen.innerHTML += 0
})

dot.addEventListener("click",function(){
    screen.innerHTML += "."
})

equal.addEventListener("click",function(){
    screen.innerHTML = eval(screen.innerHTML)
})

ac.addEventListener("click",function(){
    screen.innerHTML = ""
})

c.addEventListener("click",function(){
    screen.innerHTML = screen.innerHTML.slice(0,-1)
})

minus.addEventListener("click",function(){
    screen.innerHTML += "-"
})

multiply.addEventListener("click",function(){
    screen.innerHTML += "*"
})

plus.addEventListener("click",function(){
    screen.innerHTML += "+"
})

divison.addEventListener("click",function(){
    screen.innerHTML += "/"
})
