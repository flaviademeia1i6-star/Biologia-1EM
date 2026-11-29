
<script>
document.getElementById("quiz").addEventListener("submit", function(event) {
    event.preventDefault();

    let acertos = 0;
    const respostas = ["1", "2", "1"];

    for (let i = 0; i < 3; i++) {
        const marcada = document.querySelector(`input[name="q${i}"]:checked`);
        const feedback = document.getElementById(`fb${i}`);

        if (marcada && marcada.value === respostas[i]) {
            acertos++;
            feedback.textContent = "Correto!";
        } else {
            feedback.textContent = marcada ? "Incorreto!" : "Questão não respondida.";
        }
    }

    const resultado = document.getElementById("resultado");
    resultado.classList.remove("d-none");
    resultado.textContent = `Você acertou ${acertos} de 3 questões!`;
});
</script>