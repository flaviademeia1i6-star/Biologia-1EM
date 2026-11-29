
const gabarito=[1,2,1];
const quiz=document.getElementById("quiz");
if(quiz){
 quiz.addEventListener("submit",e=>{e.preventDefault();let acertos=0;
  gabarito.forEach((g,n)=>{const r=quiz.querySelector(`input[name=q${n}]:checked`),fb=document.getElementById("fb"+n);
   if(!r){fb.textContent="Escolha uma alternativa.";fb.className="fb erro";return}
   const ok=+r.value===g;if(ok)acertos++;fb.textContent=ok?"Correto!":"Incorreto.";fb.className="fb "+(ok?"ok":"erro")});
  const res=document.getElementById("resultado");res.textContent=`Você acertou ${acertos} de ${gabarito.length} questões.`;res.classList.remove("d-none")});
 quiz.addEventListener("reset",()=>{document.querySelectorAll(".fb").forEach(f=>f.textContent="");document.getElementById("resultado").classList.add("d-none")});
}
const form=document.getElementById("contato");
if(form){form.addEventListener("submit",e=>{e.preventDefault();form.classList.add("was-validated");
 if(form.checkValidity()){document.getElementById("ok").classList.remove("d-none");form.reset();form.classList.remove("was-validated")}})}

const quiz = document.getElementById("quiz");

const respostasCorretas = {
    q0: "1", // Mitocôndria
    q1: "2", // 46 cromossomos
    q2: "1"  // Fotossíntese
};

quiz.addEventListener("submit", function(event) {
    event.preventDefault();

    let acertos = 0;

    for (let i = 0; i < 3; i++) {
        const questao = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        const feedback = document.getElementById(`fb${i}`);

        if (questao === null) {
            feedback.textContent = "Você não respondeu esta questão.";
            feedback.style.color = "#dc3545";
        } else if (questao.value === respostasCorretas[`q${i}`]) {
            acertos++;

            feedback.textContent = "Resposta correta!";
            feedback.style.color = "#198754";
        } else {
            feedback.textContent = "Resposta incorreta. Tente revisar o conteúdo!";
            feedback.style.color = "#dc3545";
        }
    }

    const resultado = document.getElementById("resultado");

    resultado.classList.remove("d-none");
    resultado.textContent =
        `Você acertou ${acertos} de 3 questões!`;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

quiz.addEventListener("reset", function() {
    document.getElementById("resultado").classList.add("d-none");

    for (let i = 0; i < 3; i++) {
        const feedback = document.getElementById(`fb${i}`);
        feedback.textContent = "";
    }
});
