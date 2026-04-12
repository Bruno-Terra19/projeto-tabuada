const resultado = document.getElementById("resultado")
const botao = document.getElementById("btnGerar")

botao.addEventListener("click", () => {

    const numero = parseInt(document.getElementById('numero').value)
    const limite = parseInt(document.getElementById('ate').value)

    if (numero === 0 || limite === 0 || isNaN(numero) || isNaN(limite)) {
        alert("Digite um número válido")
        return
    }

    resultado.innerHTML = ""
    resultado.style.display = "block"

    for (let i = 1; i <= limite; i++) {
        const p = document.createElement("p")
        p.textContent = `${numero} x ${i} = ${numero * i}`
        resultado.appendChild(p)
    }
})