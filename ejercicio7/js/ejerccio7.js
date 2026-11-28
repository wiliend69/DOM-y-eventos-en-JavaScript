// 1. Seleccionar el input y el párrafo de ayuda
       const inputPassword = document.getElementById("password");
       const textoAyuda = document.getElementById("ayuda");

       // 2. Escuchar cada cambio mientras el usuario escribe o borra
       inputPassword.addEventListener("input", () => {
           // 3. Obtener la longitud actual del texto ingresado
           const longitud = inputPassword.value.length;

           // 4. Si el campo está vacío, limpiar mensaje y color
           if (longitud === 0) {
               textoAyuda.textContent = "";
               textoAyuda.style.color = "";
               return;
           }

           // 5. Evaluar las reglas de longitud y actualizar texto y color
           if (longitud < 6) {
               textoAyuda.textContent = "Contraseña muy corta.";
               textoAyuda.style.color = "red";
           } else if (longitud <= 9) {
               textoAyuda.textContent = "Contraseña aceptable.";
               textoAyuda.style.color = "#d97706"; // Amarillo oscuro legible sobre fondo blanco
           } else {
               textoAyuda.textContent = "Contraseña fuerte.";
               textoAyuda.style.color = "green";
           }
       });