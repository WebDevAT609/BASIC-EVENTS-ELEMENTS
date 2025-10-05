let btn = document.querySelector('button')
// btn.onclick = (evt) => {
//     console.log(evt)
//     console.log(evt.target)
//     console.log(evt.type)
//     console.log(evt.clientX, evt.clientY)
// }

// let box = document.querySelector('.box')
// box.onmouseover = () => {
//    alert('mouse is over the box')
// }


btn.addEventListener('click', () => {
    console.log("Button was clicked - 1")
})

let btnClick2 = () => {
     console.log("Button was clicked - 2")
}

btn.addEventListener("click",btnClick2)


btn.addEventListener('click', () => {
    console.log("Button was clicked - 3")
})

btn.addEventListener('click', () => {
    console.log("Button was clicked - 4")
})

btn.removeEventListener("click",btnClick2) // the second event was removed