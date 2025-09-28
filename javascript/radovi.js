document.addEventListener("DOMContentLoaded", function() {
    const loader = document.getElementById('loader-wrapper');

    // Sačekaj da se fontovi učitaju
    if (document.fonts) {
        document.fonts.ready.then(function () {
            // Sakrij loader sa animacijom
            loader.style.transition = 'opacity 0.5s ease';
            loader.style.opacity = '0';

            setTimeout(function () {
                loader.style.display = 'none';
            }, 500);

        });
    } else {
        // Fallback ako browser ne podržava FontFaceSet
        loader.style.transition = 'opacity 0.5s ease';
        loader.style.opacity = '0';

        setTimeout(function () {
            loader.style.display = 'none';
        }, 500);
    }
    // Učitavanje slika
    const slike = [
        './img/protetika1.jpg', './img/protetika2.jpg', './img/protetika3.jpg',
        './img/protetika4.jpg', './img/protetika5.jpg', './img/protetika6.jpg',
        './img/protetika7.jpg', './img/protetika8.jpg', './img/protetika9.jpg'
    ];

    const slikeRadovaContainer = document.getElementById("slikeRadova");

    slike.forEach(function(slikaSrc) {
        const colDiv = document.createElement("div");
        colDiv.className = "col-12 col-md-6 col-lg-4 p-4";

        const radoviSlikaDiv = document.createElement("div");
        radoviSlikaDiv.className = "radoviSlika";

        const img = document.createElement("img");
        img.src = slikaSrc;
        img.alt = "Slika radova";
        img.className = "w-100";
        img.loading = "lazy";

        const p = document.createElement("p");
        p.textContent = "Protetika";
        p.style.display = "none"; // inicijalno sakriven

        radoviSlikaDiv.appendChild(img);
        radoviSlikaDiv.appendChild(p);
        colDiv.appendChild(radoviSlikaDiv);
        slikeRadovaContainer.appendChild(colDiv);

        // Hover efekti
        radoviSlikaDiv.addEventListener("mouseenter", function() {
            p.style.display = "block";
        });
        radoviSlikaDiv.addEventListener("mouseleave", function() {
            p.style.display = "none";
        });
    });
});
