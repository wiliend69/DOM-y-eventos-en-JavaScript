// 1. Seleccionar luces, botones y texto de estado
        const luzRoja = document.getElementById("luzRoja");
        const luzAmarilla = document.getElementById("luzAmarilla");
        const luzVerde = document.getElementById("luzVerde");

        const btnRojo = document.getElementById("btnRojo");
        const btnAmarillo = document.getElementById("btnAmarillo");
        const btnVerde = document.getElementById("btnVerde");

        const textoEstado = document.getElementById("estado");

        // 2. Función auxiliar para apagar todas las luces antes de encender una
        function apagarLuces() {
            luzRoja.classList.remove("activa");
            luzAmarilla.classList.remove("activa");
            luzVerde.classList.remove("activa");
        }

        // 3. Activar luz roja
        btnRojo.addEventListener("click", () => {
            apagarLuces();
            luzRoja.classList.add("activa");
            textoEstado.textContent = "Detente";
        });

        // 4. Activar luz amarilla
        btnAmarillo.addEventListener("click", () => {
            apagarLuces();
            luzAmarilla.classList.add("activa");
            textoEstado.textContent = "Precaución";
        });

        // 5. Activar luz verde
        btnVerde.addEventListener("click", () => {
            apagarLuces();
            luzVerde.classList.add("activa");
            textoEstado.textContent = "Puedes avanzar";
        });