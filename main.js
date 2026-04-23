const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");

// Lógica das Abas
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            textos[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        textos[i].classList.add("ativo");
    }
}

// Lógica do Cronômetro
const contadores = document.querySelectorAll(".contador");

// Datas ajustadas para o futuro (2026)
const tempoObjetivo1 = new Date("2026-06-01T00:00:00");
const tempoObjetivo2 = new Date("2026-08-15T00:00:00");
const tempoObjetivo3 = new Date("2026-12-31T23:59:59");
const tempoObjetivo4 = new Date("2026-05-20T10:00:00");

const tempos = [tempoObjetivo1, tempoObjetivo2, tempoObjetivo3, tempoObjetivo4];

function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;

    if (tempoFinal > 0) {
        let segundos = Math.floor(tempoFinal / 1000);
        let minutos = Math.floor(segundos / 60);
        let horas = Math.floor(minutos / 60);
        let dias = Math.floor(horas / 24);

        segundos %= 60;
        minutos %= 60;
        horas %= 24;

        return [dias, horas, minutos, segundos];
    } else {
        return [0, 0, 0, 0];
    }
}

function atualizaCronometro() {
    for (let i = 0; i < contadores.length; i++) {
        const valores = calculaTempo(tempos[i]);
        
        // Atualiza os elementos no HTML
        document.getElementById("dias" + i).textContent = valores[0];
        document.getElementById("horas" + i).textContent = valores[1];
        document.getElementById("min" + i).textContent = valores[2];
        document.getElementById("seg" + i).textContent = valores[3];
    }
}

function comecaCronometro() {
    atualizaCronometro(); // Roda uma vez imediatamente
    setInterval(atualizaCronometro, 1000); // Roda a cada 1 segundo
}

comecaCronometro();