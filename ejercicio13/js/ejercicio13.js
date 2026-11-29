// 1. Seleccionar la imagen principal, el título y todas las miniaturas
        const imagenPrincipal = document.getElementById("imagenPrincipal");
        const tituloImagen = document.getElementById("tituloImagen");
        const miniaturas = document.querySelectorAll(".miniatura");

        // 2. Recorrer cada miniatura para asignarle su evento click
        miniaturas.forEach((miniatura) => {
            miniatura.addEventListener("click", () => {
                // Quitar la clase "activa" de todas las miniaturas
                miniaturas.forEach((item) => item.classList.remove("activa"));

                // Agregar la clase "activa" solo a la miniatura clickeada
                miniatura.classList.add("activa");

                // Actualizar la imagen grande y su título
                imagenPrincipal.src = miniatura.src;
                imagenPrincipal.alt = miniatura.alt;
                tituloImagen.textContent = miniatura.dataset.titulo;
            });
        });