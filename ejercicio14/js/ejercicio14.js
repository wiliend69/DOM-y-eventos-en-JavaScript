// 1. Seleccionar elementos del DOM
        const inputPresupuesto = document.getElementById("presupuestoInicial");
        const inputNombreGasto = document.getElementById("nombreGasto");
        const inputValorGasto = document.getElementById("valorGasto");
        const btnAgregarGasto = document.getElementById("btnAgregarGasto");
        const mensajeError = document.getElementById("mensajeError");

        const resumenInicial = document.getElementById("resumenInicial");
        const resumenGastado = document.getElementById("resumenGastado");
        const resumenRestante = document.getElementById("resumenRestante");
        const avisoPresupuesto = document.getElementById("avisoPresupuesto");
        const listaGastos = document.getElementById("listaGastos");

        // 2. Estado de la aplicación: arreglo con los gastos registrados
        const gastos = [];

        // 3. Función para recalcular y actualizar todo el resumen en pantalla
        function actualizarResumen() {
            const presupuesto = parseFloat(inputPresupuesto.value) || 0;

            // Sumar todos los valores del arreglo de gastos
            let totalGastado = 0;
            for (const gasto of gastos) {
                totalGastado += gasto.valor;
            }

            const restante = presupuesto - totalGastado;

            resumenInicial.textContent = presupuesto;
            resumenGastado.textContent = totalGastado;
            resumenRestante.textContent = restante;

            // Reto extra: pintar en rojo y avisar si el restante es negativo
            if (restante < 0) {
                resumenRestante.classList.add("negativo");
                avisoPresupuesto.textContent = "Has superado tu presupuesto.";
            } else {
                resumenRestante.classList.remove("negativo");
                avisoPresupuesto.textContent = "";
            }
        }

        // 4. Actualizar resumen inmediatamente si el usuario cambia el presupuesto inicial
        inputPresupuesto.addEventListener("input", actualizarResumen);

        // 5. Registrar un nuevo gasto
        btnAgregarGasto.addEventListener("click", () => {
            const nombre = inputNombreGasto.value.trim();
            const valor = parseFloat(inputValorGasto.value);

            // Validar nombre no vacío y valor numérico positivo
            if (nombre === "" || isNaN(valor) || valor <= 0) {
                mensajeError.textContent = "Escribe un nombre y un valor mayor a 0.";
                return;
            }

            mensajeError.textContent = "";

            // Guardar el gasto en el arreglo
            gastos.push({ nombre, valor });

            // Crear y agregar el <li> a la lista visible
            const item = document.createElement("li");
            item.textContent = `${nombre}: $${valor}`;
            listaGastos.appendChild(item);

            // Recalcular totales
            actualizarResumen();

            // Limpiar campos para el siguiente gasto
            inputNombreGasto.value = "";
            inputValorGasto.value = "";
            inputNombreGasto.focus();
        });