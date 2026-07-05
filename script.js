// Czekamy na załadowanie całej zawartości strony
document.addEventListener('DOMContentLoaded', function() {
    
    // Pobieramy wszystkie elementy galerii
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Dodajemy reakcję na kliknięcie w każde zdjęcie
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            
            // Na razie wyświetlamy prosty komunikat w przeglądarce. 
            // W przyszłości w tym miejscu pojawi się kod otwierający duże zdjęcie.
            console.log('Kliknięto sekcję galerii: ' + title);
        });
    });

    console.log('Strona KGM Strykowianki została pomyślnie załadowana!');
});
