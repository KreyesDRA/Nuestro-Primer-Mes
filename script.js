const main = document.querySelector("main");

const stars = document.createElement("div");
stars.className = "stars";

for (let i = 0; i < 60; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);
}

document.body.appendChild(stars);


const startButton = document.getElementById("start-button");

startButton.addEventListener("click", () => {

    document.querySelector("main").innerHTML = `
        <div class="heart">❤️</div>

        <h1>Un mes contigo...</h1>

        <p>
            Parece poco tiempo, pero ha sido suficiente
            para darme cuenta de lo especial que eres
            para mí.
        </p>

        <div class="rose">🌹</div>

        <button id="next-button">
            Continuar nuestra historia ✨
        </button>
    `;

    document.getElementById("next-button").addEventListener("click", () => {

document.addEventListener("click", function(event) {
    if (event.target.id === "final-button") {

        
document.querySelector("main").innerHTML = `
    <div class="heart">❤️</div>

    <h1>Mi persona favorita</h1>

    <p>
        Un pequeño corazón formado
        por cinco fotografías tuyas.
    </p>

    <div class="photo-heart">
        <img src="fotos/foto1.jpg" class="photo p1">
        <img src="fotos/foto2.jpg" class="photo p2">
        <img src="fotos/foto3.jpg" class="photo p3">
        <img src="fotos/foto4.jpg" class="photo p4">
        <img src="fotos/foto5.jpg" class="photo p5">
    </div>

    <h2>Mi corazón tiene tu nombre. ❤️</h2>

    <p>
        Feliz primer mes, mi amor.
        Y que sean muchos más.
    </p>
<div class="counter-box">
    <h2> Nuestro tiempo juntos ❤️</h2>
    <p id="relationship-counter">Calculando...</p>
</div>
    <div class="rose">🌹</div>
    <div class="secret-box">
    <p>Hay algo más que quiero decirte...</p>
    <button id="secret-button">💗 Toca aquí</button>
    <p id="secret-message" style="display:none;">
        Si pudiera volver al 24 de noviembre, volvería a elegirte
        sin pensarlo. Gracias por este primer mes tan bonito.
        Y recuerda que nuestra historia apenas comienza. ❤️
    </p>
</div>
`;
function actualizarContador() {
    const inicio = new Date(2026, 10, 24);
    const ahora = new Date();

    let diferencia = Math.max(0, ahora - inicio);

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia % 86400000) / 3600000);
    const minutos = Math.floor((diferencia % 3600000) / 60000);
    const segundos = Math.floor((diferencia % 60000) / 1000);

    document.getElementById("relationship-counter").textContent =
        `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos ❤️`;
}

actualizarContador();
setInterval(actualizarContador, 1000);
const secretButton = document.getElementById("secret-button");
const secretMessage = document.getElementById("secret-message");

secretButton.addEventListener("click", () => {
    secretMessage.style.display = "block";
    secretButton.textContent = "❤️";
    const endingButton = document.createElement("button");

endingButton.id = "ending-button";
endingButton.textContent = "Continuar nuestra historia ❤️";

secretMessage.appendChild(endingButton);

endingButton.addEventListener("click", mostrarFinal);
});
    }
});

        
document.querySelector("main").innerHTML = `
    <div class="rose">🌹</div>

    <div class="letter">
        <h1>Una carta para ti 💌</h1>

        <p>
            Mi amor, hoy cumplimos nuestro primer mes
            juntos y no sabes lo feliz que me hace
            poder compartir esta historia contigo.
        </p>

        <p>
            Gracias por cada sonrisa, cada conversación,
            cada momento y por hacer que mis días
            tengan algo tan bonito.
        </p>

        <p>
            Puede que apenas sea nuestro primer mes,
            pero quiero que sea el primero de muchísimos
            momentos que todavía nos esperan.
        </p>

        <p>
            Te quiero muchísimo. ❤️
        </p>

        <h2>Feliz primer mes, mi amor. ❤️</h2>
        <button id="final-button">
        Tengo algo más que decirte ❤️
        </button>
    </div>
`;


    });

});

function createPetal() {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.textContent = "🌸";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (5 + Math.random() * 5) + "s";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}

setInterval(createPetal, 700);
function mostrarFinal() {
    document.querySelector("main").innerHTML = `
        <div class="heart">❤️</div>
        <h1>Nuestra historia continúa</h1>

        <p class="final-message">
            Un mes fue suficiente para darme cuenta
            de que quiero seguir escribiendo esta historia contigo.
            Gracias por cada momento, cada sonrisa
            y cada recuerdo que hemos creado.
        </p>

        <h2>Y esto apenas comienza... ❤️</h2>

        <div class="rose">🌹</div>

        <button onclick="location.reload()">
            Volver a vivir nuestro primer mes ❤️
        </button>
    `;
}