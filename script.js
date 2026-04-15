const textFirst = "  ".trim()
const textSecond = "  ".trim()
if (!textFirst || !textSecond) {
    console.log("Не всі поля заповнені")
} else {
    console.log("Обидва поля заповнені")
}
const firstnum = 4
const secondnum = 5
if (firstnum+secondnum > 10) {
    console.log("Сума більша за 10")
} else {
    console.log("Сума менша або дорівнює 10")
}
const text = "I love JavaScript"
if (text.includes("JavaScript")) {
    console.log("Текст містить слово JavaScript")
} else {
    console.log("Текст не містить слово JavaScript")
}
const number = 11
if (number >= 10 && number <= 20) {
    console.log("Число входить в діапазон від 10 до 20")
} else (
    console.log("Число не входить в діапазон від 10 до 20")
)
const myname = "Vadym"
const email = "randomEmail@gmail.com"
const pass = "******"
if ((myname.length) >= 3 && email.includes("@") && (pass.length) >= 6) {
    console.log("Перенаправлення на іншу сторінку")
} else {
    console.log("Помилка: неправильне заповнення")
}