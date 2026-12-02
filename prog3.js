const buscador = document.getElementById("buscador");
const tablas = document.querySelectorAll("table");
const mensaje = document.getElementById("mensaje");

buscador.addEventListener("input", function() {

    let texto = buscador.value.toLowerCase();
    let resultados = 0;

    tablas.forEach(function(tabla) {

        let filas = tabla.querySelectorAll("tbody tr");

        filas.forEach(function(fila) {

            let contenido = fila.textContent.toLowerCase();

            if (contenido.includes(texto)) {
                fila.classList.remove("oculto");
                resultados++;
            } else {
                fila.classList.add("oculto");
            }

        });

    });

    if (texto === "") {
        mensaje.textContent = "";
    } else if (resultados === 0) {
        mensaje.textContent = "No se encontraron atajos.";
    } else {
        mensaje.textContent = "Atajos encontrados: " + resultados;
    }

});