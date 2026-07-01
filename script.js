const baseOneInput = document.getElementById('baseOneValue')
const baseTwoInput = document.getElementById('baseTwoValue')
const heightInput = document.getElementById('heightValue')
const calcBtnButton = document.getElementById('calcBtn')

const trapAreaDisplay = document.getElementById('trapArea')

const calcArea = () => {
    let a = baseOneInput.value
    let b = baseTwoInput.value
    let h = heightInput.value
    let answer = ((a + b) * h) / 2
    console.log(answer);

    trapAreaDisplay.innerHTML = (answer);
}