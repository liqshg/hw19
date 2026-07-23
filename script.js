// 1

const radios = document.querySelectorAll('input[name="color"]')

radios.forEach(radio => {
    radio.addEventListener("click", event => {
        document.body.style.backgroundColor = event.target.value
    })
})


// 2.1

const span = document.querySelector("#name-output")
const input = document.querySelector("#name-input")

input.addEventListener("input", () => {
    const result = input.value.trim()

    if (result !== "") {
        span.textContent = result
    }
})


// 2.2

const inputValidation = document.querySelector("#validation-input")

inputValidation.addEventListener("blur", () => {
    const min = parseInt(inputValidation.dataset.length)
    if (inputValidation.value.length >= min) {
        inputValidation.style.border = "2px solid lime"
    } else {
        inputValidation.style.border = "2px solid red"
    }
})


// 3

const text = document.querySelector("#text")
const inputFont = document.querySelector("#font-size-control")
text.style.fontSize = `${inputFont.value}px`

inputFont.addEventListener("input", () => {
    text.style.fontSize = `${inputFont.value}px`
})