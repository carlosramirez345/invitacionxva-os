document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CONTROL DE AUDIO PREMIUM (Fade In/Out)
    // ==========================================
    const audioBtn = document.getElementById('audio-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    // Volumen inicial bajo para que no asuste al usuario
    bgMusic.volume = 0; 

    // Función para subir el volumen gradualmente (Fade In)
    const fadeAudioIn = () => {
        bgMusic.play();
        let volume = 0;
        const fadeInterval = setInterval(() => {
            if (volume < 0.5) { // Volumen máximo al 50% por elegancia
                volume += 0.05;
                bgMusic.volume = volume;
            } else {
                clearInterval(fadeInterval);
            }
        }, 100);
    };

    // Función para bajar el volumen gradualmente (Fade Out)
    const fadeAudioOut = () => {
        let volume = bgMusic.volume;
        const fadeInterval = setInterval(() => {
            if (volume > 0.05) {
                volume -= 0.05;
                bgMusic.volume = volume;
            } else {
                clearInterval(fadeInterval);
                bgMusic.pause();
            }
        }, 100);
    };

    // Evento del botón de música
    audioBtn.addEventListener('click', () => {
        if (!isPlaying) {
            fadeAudioIn();
            audioBtn.innerHTML = '<span class="music-icon">⏸️🎶</span>';
            audioBtn.style.boxShadow = "0 0 15px rgba(212, 175, 55, 0.6)"; // Brillo dorado activo
        } else {
            fadeAudioOut();
            audioBtn.innerHTML = '<span class="music-icon">▶️✨</span>';
            audioBtn.style.boxShadow = "none";
        }
        isPlaying = !isPlaying;
    });

    // ==========================================
    // 2. CONTADOR REGRESIVO ELEGANTE
    // ==========================================
    const countdownElement = document.getElementById('countdown');
    // Fecha del evento: 26 de Diciembre de 2026 a las 17:00 Hrs
    const eventDate = new Date('December 26, 2026 17:00:00').getTime();

    const updateCountdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = eventDate - now;

        // Si la fecha ya pasó
        if (distance < 0) {
            clearInterval(updateCountdown);
            countdownElement.innerHTML = "<div class='event-started'>¡El momento mágico ha comenzado!</div>";
            return;
        }

        // Cálculos de tiempo
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Formatear números para que siempre tengan dos dígitos (ej. 09 en lugar de 9)
        const formatNum = (num) => num < 10 ? `0${num}` : num;

        // Inyección del HTML con clases para estilizar en CSS
        countdownElement.innerHTML = `
            <div class="time-block">
                <span class="number">${days}</span>
                <span class="label">Días</span>
            </div>
            <span class="separator">:</span>
            <div class="time-block">
                <span class="number">${formatNum(hours)}</span>
                <span class="label">Hrs</span>
            </div>
            <span class="separator">:</span>
            <div class="time-block">
                <span class="number">${formatNum(minutes)}</span>
                <span class="label">Min</span>
            </div>
            <span class="separator">:</span>
            <div class="time-block">
                <span class="number">${formatNum(seconds)}</span>
                <span class="label">Seg</span>
            </div>
        `;
    }, 1000);

});