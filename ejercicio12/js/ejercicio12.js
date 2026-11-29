// 1. Seleccionar el input, el botón y el contenedor
        const inputNumero = document.getElementById("numero");
        const btnGenerar = document.getElementById("btnGenerar");
        const contenedor = document.getElementById("contenedorResultado");

        function generarTabla() {
            // 2. Validar que el campo no esté vacío y contenga un número válido
            const textoIngresado = inputNumero.value.trim();
            const numero = Number(textoIngresado);

            if (textoIngresado === "" || Number.isNaN(numero)) {
                contenedor.innerHTML = `<p class="error">Por favor, escribe un número válido.</p>`;
                inputNumero.focus();
                return;
            }

            // 3. Limpiar el contenido anterior para que no se acumulen tablas
            contenedor.innerHTML = "";

            // 4. Crear la estructura de la tabla HTML
            const tabla = document.createElement("table");
            const thead = document.createElement("thead");
            const tbody = document.createElement("tbody");

            thead.innerHTML = `
                <tr>
                    <th>Operación</th>
                    <th>Resultado</th>
                </tr>
            `;

            // 5. Generar las filas del 1 al 10
            for (let i = 1; i <= 10; i++) {
                const fila = document.createElement("tr");

                const celdaOperacion = document.createElement("td");
                celdaOperacion.textContent = `${numero} × ${i}`;

                const celdaResultado = document.createElement("td");
                celdaResultado.textContent = numero * i;

                fila.appendChild(celdaOperacion);
                fila.appendChild(celdaResultado);
                tbody.appendChild(fila);
            }

            // 6. Insertar encabezado, cuerpo y tabla en el contenedor
            tabla.appendChild(thead);
            tabla.appendChild(tbody);
            contenedor.appendChild(tabla);
        }

        // 7. Escuchar clic en el botón y tecla Enter en el input
        btnGenerar.addEventListener("click", generarTabla);

        inputNumero.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter") {
                generarTabla();
            }
        });