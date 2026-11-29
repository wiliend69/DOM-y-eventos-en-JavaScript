// 1. Seleccionar elementos del DOM
        const inputTarea = document.getElementById("inputTarea");
        const selectPrioridad = document.getElementById("selectPrioridad");
        const btnAgregar = document.getElementById("btnAgregar");
        const mensajeError = document.getElementById("mensajeError");
        const contadorPendientes = document.getElementById("contadorPendientes");
        const listaTareas = document.getElementById("listaTareas");
        const botonesFiltro = document.querySelectorAll(".filtros button");

        // 2. Estado de la aplicación: arreglo de objetos tarea y filtro activo
        let tareas = [];
        let filtroActual = "todas";

        // 3. Renderizar la lista y actualizar el contador según el estado actual
        function renderizarTareas() {
            listaTareas.innerHTML = "";

            // Calcular pendientes totales sin importar el filtro visual
            const pendientes = tareas.filter((t) => !t.completada).length;
            contadorPendientes.textContent = pendientes;

            // Filtrar qué tareas mostrar en pantalla
            const tareasFiltradas = tareas.filter((tarea) => {
                if (filtroActual === "pendientes") return !tarea.completada;
                if (filtroActual === "completadas") return tarea.completada;
                return true;
            });

            for (const tarea of tareasFiltradas) {
                const li = document.createElement("li");
                li.className = `tarea ${tarea.completada ? "completada" : ""}`;

                // Reto extra: mensaje nativo al pasar el mouse (tooltip)
                li.title = tarea.completada
                    ? `Tarea completada (Prioridad ${tarea.prioridad})`
                    : `Haz clic en Completar cuando termines "${tarea.nombre}"`;

                // Contenido: nombre + insignia de prioridad
                const info = document.createElement("div");
                info.innerHTML = `
                    <span class="texto-tarea">${tarea.nombre}</span>
                    <span class="etiqueta prioridad-${tarea.prioridad}">${tarea.prioridad}</span>
                `;

                // Contenedor de botones
                const acciones = document.createElement("div");
                acciones.className = "acciones";

                const btnCompletar = document.createElement("button");
                btnCompletar.textContent = tarea.completada ? "Completada" : "Completar";
                btnCompletar.disabled = tarea.completada;
                btnCompletar.addEventListener("click", () => {
                    tarea.completada = true;
                    renderizarTareas();
                });

                // Reto extra: botón Eliminar
                const btnEliminar = document.createElement("button");
                btnEliminar.textContent = "Eliminar";
                btnEliminar.addEventListener("click", () => {
                    tareas = tareas.filter((t) => t.id !== tarea.id);
                    renderizarTareas();
                });

                acciones.appendChild(btnCompletar);
                acciones.appendChild(btnEliminar);

                li.appendChild(info);
                li.appendChild(acciones);
                listaTareas.appendChild(li);
            }
        }

        // 4. Agregar nueva tarea
        function agregarTarea() {
            const nombre = inputTarea.value.trim();
            const prioridad = selectPrioridad.value;

            if (nombre === "") {
                mensajeError.textContent = "Escribe el nombre de la tarea.";
                inputTarea.focus();
                return;
            }

            mensajeError.textContent = "";

            tareas.push({
                id: Date.now(),
                nombre,
                prioridad,
                completada: false
            });

            inputTarea.value = "";
            inputTarea.focus();
            renderizarTareas();
        }

        btnAgregar.addEventListener("click", agregarTarea);
        inputTarea.addEventListener("keydown", (e) => {
            if (e.key === "Enter") agregarTarea();
        });

        // 5. Cambiar entre filtros (Todas / Pendientes / Completadas)
        botonesFiltro.forEach((boton) => {
            boton.addEventListener("click", () => {
                botonesFiltro.forEach((b) => b.classList.remove("activo"));
                boton.classList.add("activo");
                filtroActual = boton.dataset.filtro;
                renderizarTareas();
            });
        });