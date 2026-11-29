
        const form = document.getElementById("formularioRegistro");
        const inputNombre = document.getElementById("nombre");
        const inputCorreo = document.getElementById("correo");
        const inputEdad = document.getElementById("edad");

        const errorNombre = document.getElementById("errorNombre");
        const errorCorreo = document.getElementById("errorCorreo");
        const errorEdad = document.getElementById("errorEdad");
        const mensajeExito = document.getElementById("mensajeExito");

        // 2. Escuchar el envío del formulario
        form.addEventListener("submit", (evento) => {
            // Evita que la página se recargue al enviar el <form>
            evento.preventDefault();

            // Limpiar mensajes previos antes de volver a validar
            errorNombre.textContent = "";
            errorCorreo.textContent = "";
            errorEdad.textContent = "";
            mensajeExito.textContent = "";

            const nombre = inputNombre.value.trim();
            const correo = inputCorreo.value.trim();
            const edad = Number(inputEdad.value);

            let esValido = true;

            // 3. Validar nombre
            if (nombre === "") {
                errorNombre.textContent = "Escribe tu nombre.";
                esValido = false;
            }

            // 4. Validar correo (no vacío y debe incluir @)
            if (correo === "") {
                errorCorreo.textContent = "Escribe tu correo electrónico.";
                esValido = false;
            } else if (!correo.includes("@")) {
                errorCorreo.textContent = "Escribe un correo válido.";
                esValido = false;
            }

            // 5. Validar edad (no vacía y mayor o igual a 18)
            if (inputEdad.value.trim() === "" || isNaN(edad)) {
                errorEdad.textContent = "Escribe tu edad.";
                esValido = false;
            } else if (edad < 18) {
                errorEdad.textContent = "Debes tener al menos 18 años.";
                esValido = false;
            }

            // 6. Mostrar mensaje de éxito solo si todos los campos pasaron
            if (esValido) {
                mensajeExito.textContent = "Registro completado correctamente.";
                form.reset();
            }
        });