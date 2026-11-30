let display = document.getElementById('display')
let displayColor = document.getElementById('display-color')

const colorCodeFormat = '0123456789abcdef'

const changeColor = ()  => {

    let colorCode = '#'
    for (let i =0; i < 6; i++){
        let randNo = Math.floor(Math.random() * 16)
        colorCode += colorCodeFormat[randNo]
    }
    displayColor.innerHTML = colorCode
    display.style.backgroundColor = colorCode
 }
changeColor()