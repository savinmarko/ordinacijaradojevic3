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
    // Slajder
    let nizHeroSlika = ['heroImg1', 'heroImg2', 'heroImg3'];
    let slika = document.getElementById("slider-img");
    let index = 0;

    function promeniSliku() {
        slika.style.backgroundImage = 'url("./img/' + nizHeroSlika[index] + '.jpg")';
        index = (index + 1) % nizHeroSlika.length;
    }

    promeniSliku();
    setInterval(promeniSliku, 4000);


// FAQ sekcija za stomatološku ordinaciju

let questions = [
  'Koliko često treba da dolazim na stomatološki pregled?',
  'Da li lečenje zuba boli?',
  'Koliko traje izrada krunice ili mosta?',
  'Koja je razlika između bele i crne plombe?',
  'Da li se vađenje zuba obavlja pod anestezijom?',
  'Da li mogu izbeliti zube ako imam plombe?',
  'Kako da zakažem termin i da li je potrebno da dođem ranije?'
];

let answers = [
  'Preporučuje se da dolazite na kontrolni pregled svakih 6 meseci, čak i ako nemate simptome. Redovne kontrole omogućavaju rano otkrivanje problema i jednostavnije lečenje.',
  'Većina zahvata se obavlja pod lokalnom anestezijom, pa je bol sveden na minimum. Naš cilj je da vam tretman bude što prijatniji i bez stresa.',
  'U proseku, izrada krunice ili mosta traje od 5 do 10 dana, uključujući pripremu zuba, uzimanje otisaka i probu. Postoji i mogućnost privremenih rešenja do završetka rada.',
  'Bela (kompozitna) plomba estetski se uklapa sa bojom zuba i idealna je za prednje zube. Crna (amalgamska) plomba je dugotrajnija, ali manje estetska i koristi se češće na bočnim zubima.',
  'Da, vađenje zuba se uvek radi uz lokalnu anesteziju, tako da je postupak potpuno bezbolan. Nakon intervencije dajemo uputstva za oporavak.',
  'Možete, ali je važno znati da izbeljivanje ne menja boju postojećih plombi. Preporučuje se njihova zamena nakon izbeljivanja, kako bi se ujednačila boja.',
  'Termin možete zakazati telefonom ili putem našeg sajta. Preporučujemo da dođete 5–10 minuta ranije kako bismo imali dovoljno vremena za administraciju i pripremu.'
];

html="";

for(let i=0;i<questions.length; i++) {
  console.log(i)
  html+='<div class="qanda my-2"><div class="question w-100 d-flex justify-content-between p-3 bg-smoke-color border-bottom border-end"><h5 class="m-0">'+questions[i]+'</h5><i class="fa fa-chevron-down"></i></div><div class="answer">'+answers[i]+'</div></div>'
}
document.querySelector(".questions").innerHTML=html;

const qandas = document.querySelectorAll('.qanda');

qandas.forEach(item => {
  const question = item.querySelector('.question');
  const answer = item.querySelector('.answer');

  // Inicijalno sakrij answer
  answer.style.maxHeight = '0';
  answer.style.overflow = 'hidden';
  answer.style.transition = 'max-height 0.3s ease';

  question.addEventListener('click', () => {
    const isOpen = answer.style.maxHeight !== '0px' && answer.style.maxHeight !== '';

    // Prvo zatvori sve ostale
    qandas.forEach(otherItem => {
      if (otherItem !== item) {
        const otherAnswer = otherItem.querySelector('.answer');
        otherAnswer.style.maxHeight = '0';
        otherItem.querySelector('.fa').classList.remove('fa-chevron-up');
        otherItem.querySelector('.fa').classList.add('fa-chevron-down');
      }
    });

    if (isOpen) {
      // Zatvori ovaj
      answer.style.maxHeight = '0';
      question.querySelector('.fa').classList.remove('fa-chevron-up');
      question.querySelector('.fa').classList.add('fa-chevron-down');
    } else {
      // Otvori ovaj - postavi maxHeight na scrollHeight za animaciju
      answer.style.maxHeight = answer.scrollHeight + 'px';
      question.querySelector('.fa').classList.remove('fa-chevron-down');
      question.querySelector('.fa').classList.add('fa-chevron-up');
    }
  });
});
});