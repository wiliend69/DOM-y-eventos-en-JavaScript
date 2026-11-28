// 1. Seleccionar los inputs del formulario
        const inputNombre = document.getElementById("inputNombre");
        const inputProfesion = document.getElementById("inputProfesion");
        const inputFoto = document.getElementById("inputFoto");

        // 2. Seleccionar los elementos de la tarjeta que van a cambiar
        const tarjetaNombre = document.getElementById("tarjetaNombre");
        const tarjetaProfesion = document.getElementById("tarjetaProfesion");
        const tarjetaFoto = document.getElementById("tarjetaFoto");

        // Guardamos la imagen por defecto para restaurarla si borran la URL o falla la carga
        const fotoPorDefecto = "https://via.placeholder.com/110?text=Foto";

        // 3. Actualizar el nombre en tiempo real
        inputNombre.addEventListener("input", () => {
            const valor = inputNombre.value.trim();
            // Si el input queda vacío, vuelve al texto de ejemplo
            tarjetaNombre.textContent = valor !== "" ? valor : "Tu nombre";
        });

        // 4. Actualizar la profesión en tiempo real
        inputProfesion.addEventListener("input", () => {
            const valor = inputProfesion.value.trim();
            tarjetaProfesion.textContent = valor !== "" ? valor : "Tu profesión";
        });

        // 5. Actualizar la imagen cuando se ingresa una URL
        inputFoto.addEventListener("input", () => {
            const url = inputFoto.value.trim();
            tarjetaFoto.src = url !== "" ? url : fotoPorDefecto;
        });

        // 6. Respaldo: si la URL escrita está rota o aún no es una imagen válida, mostrar la de ejemplo
        tarjetaFoto.addEventListener("error", () => {
            tarjetaFoto.src = fotoPorDefecto;
        });