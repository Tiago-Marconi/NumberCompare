// COMPARADOR DE 2 NÚMEROS

document.getElementById("formDois").addEventListener("submit", function(event) {

    event.preventDefault();

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let resultado = document.getElementById("resultadoDois");

    // Validar os valores introduzidos
    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        resultado.textContent = "Por favor, introduz números válidos.";
    }

    else if (num1 > num2) {
        resultado.innerHTML =
            "<h3>Resultado da comparação</h3>" +
            "<p><strong>Maior número:</strong> " + num1 + "</p>" +
            "<p><strong>Menor número:</strong> " + num2 + "</p>" +
            "<p>Todos os números são diferentes.</p>";
    }

    else if (num2 > num1) {
        resultado.innerHTML =
            "<h3>Resultado da comparação</h3>" +
            "<p><strong>Maior número:</strong> " + num2 + "</p>" +
            "<p><strong>Menor número:</strong> " + num1 + "</p>" +
            "<p>Todos os números são diferentes.</p>";
    }

    else {
        resultado.innerHTML =
            "<h3>Resultado da comparação</h3>" +
            "<p>Os dois números são iguais: <strong>" + num1 + "</strong></p>";
    }

});


// COMPARADOR DE 3 NÚMEROS

document.getElementById("formTres").addEventListener("submit", function(event) {

    event.preventDefault();

    let num1 = Number(document.getElementById("num3").value);
    let num2 = Number(document.getElementById("num4").value);
    let num3 = Number(document.getElementById("num5").value);

    let resultado = document.getElementById("resultadoTres");

    // Validar os valores introduzidos
    if (!Number.isFinite(num1) || !Number.isFinite(num2) ||
        !Number.isFinite(num3)) {

        resultado.textContent = "Por favor, introduz números válidos.";
    }

    else {

        // Encontrar o maior e o menor número
        let maior = num1;
        let menor = num1;

        if (num2 > maior) {
            maior = num2;
        }

        if (num3 > maior) {
            maior = num3;
        }

        if (num2 < menor) {
            menor = num2;
        }

        if (num3 < menor) {
            menor = num3;
        }

        let texto = "<h3>Resultado da comparação</h3>";

        texto += "<p><strong>Maior número:</strong> " + maior + "</p>";
        texto += "<p><strong>Menor número:</strong> " + menor + "</p>";

        // Verificar quais são os números iguais
        if (num1 == num2 && num2 == num3) {

            texto += "<p>Os três números são iguais.</p>";

        }

        else if (num1 == num2) {

            texto += "<p>O primeiro e o segundo números são iguais.</p>";

        }

        else if (num1 == num3) {

            texto += "<p>O primeiro e o terceiro números são iguais.</p>";

        }

        else if (num2 == num3) {

            texto += "<p>O segundo e o terceiro números são iguais.</p>";

        }

        else {

            texto += "<p>Todos os números são diferentes.</p>";

        }

        resultado.innerHTML = texto;

    }

});


// LIMPAR OS RESULTADOS QUANDO OS FORMULÁRIOS SÃO REINICIADOS

document.getElementById("formDois").addEventListener("reset", function() {
    document.getElementById("resultadoDois").innerHTML =
        "<p>Os resultados aparecerão aqui.</p>";
});

document.getElementById("formTres").addEventListener("reset", function() {
    document.getElementById("resultadoTres").innerHTML =
        "<p>Os resultados aparecerão aqui.</p>";
});