const computerhands = ['rock','paper','scissor']

const display = document.getElementById('display')

const shoot = (hand) => {
    let randno = Math.floor(Math.random() * computerhands.length)
    let computerhand = computerhands[randno]

    if (hand === computerhand) {
        display.innerHTML = 'Game tie'
    } else if (
        hand ==='rock' && computerhand === 'scissor'||
        hand ==='paper' && computerhand === 'rock'||
        hand ==='scissor' && computerhand === 'paper'
    ){
        display.innerHTML = 'You Win'

    }else {
        display.innerHTML = 'Computer Wins'
    }
}+