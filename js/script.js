// Scripts extraídos automaticamente

// Bloqueia clique direito
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        }, false);

        // Bloqueia teclas de atalho (Ctrl+C, Ctrl+U, Ctrl+S, F12, etc)
        document.onkeydown = function(e) {
            if (e.keyCode == 123) { // F12
                return false;
            }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { // Ctrl+Shift+I
                return false;
            }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) { // Ctrl+Shift+C
                return false;
            }
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { // Ctrl+Shift+J
                return false;
            }
            if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // Ctrl+U
                return false;
            }
            if (e.ctrlKey && e.keyCode == 'C'.charCodeAt(0)) { // Ctrl+C
                return false;
            }
        };

        // Bloqueia o evento de cópia
        document.addEventListener('copy', function(e) {
            e.preventDefault();
        });

        // Bloqueia o evento de arrastar (útil para imagens)
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });

