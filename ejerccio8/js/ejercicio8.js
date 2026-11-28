// 1. Seleccionar los elementos del DOM
        const inputProducto = document.getElementById("producto");
        const btnAgregar = document.getElementById("btnAgregar");
        const mensajeError = document.getElementById("mensaje");
        const lista = document.getElementById("listaCompras");

        // 2. Función encargada de validar y agregar el producto
        function agregarProducto() {
            // .trim() elimina espacios en blanco al inicio y al final
            const nombreProducto = inputProducto.value.trim();

            // Reto extra: validar que no esté vacío
            if (nombreProducto === "") {
                mensajeError.textContent = "Por favor, escribe un producto antes de agregar.";
                inputProducto.focus();
                return;
            }

            // Limpiar el mensaje de error si el dato es válido
            mensajeError.textContent = "";

            // 3. Crear el nuevo elemento <li> y asignarle el texto
            const nuevoItem = document.createElement("li");
            nuevoItem.textContent = nombreProducto;

            // 4. Insertar el <li> al final del <ul> sin borrar los anteriores
            lista.appendChild(nuevoItem);

            // 5. Dejar el input limpio y con el cursor listo para escribir
            inputProducto.value = "";
            inputProducto.focus();
        }

        // 6. Ejecutar al hacer clic en el botón
        btnAgregar.addEventListener("click", agregarProducto);

        // Extra de usabilidad: permitir agregar también al presionar Enter
        inputProducto.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter") {
                agregarProducto();
            }
        });