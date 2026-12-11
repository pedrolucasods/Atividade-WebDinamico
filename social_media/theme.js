// funcionalidade de troca de temas e armazenar no localStoraged

const root = document.documentElement
const button = document.getElementById("theme-toggle")

button.addEventListener("click", () => {
    const darkTheme = root.classList.toggle("dark")
    localStorage.setItem("theme", darkTheme ? "dark" : "light")
})
