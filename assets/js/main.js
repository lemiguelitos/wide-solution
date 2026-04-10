/* ══════════════════════════════════════════════════════
   1. NAVBAR — scroll + menu mobile
   ══════════════════════════════════════════════════════ */

/**
 * navbar scroll et menu mobile
 * - 2 : navbar scroll : ajouter une classe "scroll-header" à la navbar lorsque l'utilisateur fait défiler la page de plus de 50px
 * - 1: menu mobile : ajouter une classe "show-menu" au menu de navigation lorsque l'utilisateur clique sur le bouton de menu, et la supprimer lorsque l'utilisateur clique sur le bouton de fermeture
*/

const navbar_toggle = document.getElementById('navbar_toggle');
const navbar_menu = document.getElementById('navbar_menu');
const nvbar_close = document.getElementById('navbar_close');

if (navbar_toggle) {
    navbar_toggle.addEventListener('click', () => {
        navbar_menu.classList.add('show-menu');
    });
}

if (navbar_close) {
    navbar_close.addEventListener('click', () => {
        navbar_menu.classList.remove('show-menu');
    });
}

const scrollnavbar = () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY >= 50) {
        navbar.classList.add('scrolled'); 

    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', scrollnavbar);

(function () {

    const navbar = document.getElementById('navbar');

/* ── Marque le lien actif selon la page courante ── */
    var pageCourante = location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.navbar-link').forEach(function (lien) {
        var href = (lien.getAttribute('href') || '').split('/').pop();
        if (href === pageCourante || (pageCourante === '' && href === 'index.html')) {
            lien.classList.add('active');
        }
    });
})();

/* ── Fermer le menu mobile si on clique ailleurs sur la page ── */

document.addEventListener('click', function(e){

    const clicDansMenu = navbar_menu.contains(e.target);
    const clicSurToggle = navbar_toggle.contains(e.target);

    if (!clicDansMenu && !clicSurToggle) {

        if (navbar_menu.classList.contains('show-menu')) {
            navbar_menu.classList.remove('show-menu');
        }

    }

});


/* ══════════════════════════════════════════════════════
   2. SCROLL REVEAL — apparition des éléments au scroll
   ══════════════════════════════════════════════════════ */
(function () {

    var selecteurs = [
        '.reveal',
        '.reveal-l',
        '.reveal-r',
        '.services-card',
        '.feature-item',
        '.testi-card',
        '.value-card',
        '.team-card',
        '.timeline-item',
        '.process-step',
        '.sfc'
    ].join(', ');

    var elements = document.querySelectorAll(selecteurs);

    /* Rien à observer sur cette page → on sort */
    if (!elements.length) return;

    var observateur = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observateur.unobserve(entry.target); /* ne se déclenche qu'une fois */
                }
            });
        },
        { threshold: 0.12 } /* se déclenche quand 12 % de l'élément est visible */
    );

    elements.forEach(function (el) {
        observateur.observe(el);
    });

})();


/* ══════════════════════════════════════════════════════
   3. COMPTEURS ANIMÉS — monte de 0 au chiffre cible
   ══════════════════════════════════════════════════════ */
(function () {

    var section = document.getElementById('stats');

    /* Pas de section stats sur cette page → on sort */
    if (!section) return;

    /* ── Courbe d'accélération : ralentit progressivement vers la fin ── */
    function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    /* ── Anime un seul compteur ── */
    function animerCompteur(el) {
        var cible = parseFloat(el.dataset.target);
        var duree = parseInt(el.dataset.duration) || 2000;
        var debut = performance.now();

        (function etape(maintenant) {
            var progres  = Math.min((maintenant - debut) / duree, 1);
            var facilite = easeOutQuart(progres);

            el.textContent = Math.floor(facilite * cible);

            if (progres < 1) {
                requestAnimationFrame(etape);
            } else {
                el.textContent = cible; /* valeur exacte à la fin */
            }
        })(debut);
    }

    /* ── Déclenche tout quand la section entre dans le viewport ── */
    var observateur = new IntersectionObserver(
        function (entries) {
            if (!entries[0].isIntersecting) return;

            /* 1. Fait apparaître les cartes */
            section.querySelectorAll('.stat-card').forEach(function (carte) {
                carte.classList.add('visible');
            });

            /* 2. Lance les compteurs */
            section.querySelectorAll('.stat-number').forEach(function (num) {
                animerCompteur(num);
            });

            /* 3. Ne se déclenche qu'une seule fois */
            observateur.unobserve(section);
        },
        { threshold: 0.25 } /* se déclenche quand 25 % de la section est visible */
    );

    observateur.observe(section);

})();


/* ══════════════════════════════════════════════════════
   4. FAQ ACCORDION — ouvre / ferme les réponses
   ══════════════════════════════════════════════════════ */
(function () {

    document.querySelectorAll('.faq-question').forEach(function (bouton) {

        bouton.addEventListener('click', function () {
            var item   = bouton.closest('.faq-item');
            var ouvert = item.classList.contains('open');

            /* Ferme tous les items ouverts */
            document.querySelectorAll('.faq-item.open').forEach(function (autreItem) {
                autreItem.classList.remove('open');
            });

            /* Si cet item était fermé, on l'ouvre */
            if (!ouvert) {
                item.classList.add('open');
            }
        });

    });

})();

/* ══════════════════════════════════════════════════════
   5. pour l'envoie du formulaire de contact
   ══════════════════════════════════════════════════════ */
const contactForm  = document.getElementById('contact_form');
const formSuccess  = document.getElementById('form_success');

const sendEmail = (e) => {
    e.preventDefault();

    const boutonEnvoi         = contactForm.querySelector('.form-submit');
    boutonEnvoi.textContent   = 'Envoi en cours...';   // ← AVANT l'envoi (pas dans .then)
    boutonEnvoi.disabled      = true;

    // ✅ Collecter les valeurs manuellement
    const templateParams = {
        prenom:     document.getElementById('prenom').value,
        nom:        document.getElementById('nom').value,
        email:      document.getElementById('email').value,
        telephone:  document.getElementById('telephone').value,  // ← id="telephon"
        entreprise: document.getElementById('entreprise').value,
        service:    document.getElementById('service').value,
        message:    document.getElementById('message').value,
    };

    emailjs.send('service_qe2qirh', 'template_j5mbz2u', templateParams, 'JUBSRGO13LS_aPiCk')
        .then(() => {
            // Affiche le succès
            setTimeout(() => {
                contactForm.style.display = 'none';
                if (formSuccess) formSuccess.classList.add('show');
            }, 400);

            // Réinitialise après 5s
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = '';
                boutonEnvoi.textContent   = 'Envoyer le message';
                boutonEnvoi.disabled      = false;
                if (formSuccess) formSuccess.classList.remove('show');
            }, 5000);

        }, (error) => {
            console.error('Erreur EmailJS :', error);
            alert('Une erreur est survenue. Veuillez réessayer plus tard.');
            boutonEnvoi.textContent = 'Envoyer le message';
            boutonEnvoi.disabled    = false;
        });
};

if (contactForm) {
    contactForm.addEventListener('submit', sendEmail);
}


/* ══════════════════════════════════════════════════════
   5. pour les liens du footer
   ══════════════════════════════════════════════════════ */ 
const foot_list_items = document.querySelectorAll('.foot_list1_li');

foot_list_items.forEach((item) => {
    const button = item.querySelector('.toplist'); // bouton à l'intérieur du li
    let toggleindex = 0;

    button.addEventListener('click', () => {
        if (toggleindex === 0) {
            item.style.height = `${item.scrollHeight}px`;
            toggleindex++;
        } else {
            item.style.height = '63px';
            toggleindex = 0;
        }
    });
});



/* ══════════════════════════════════════════════════════
   6. pour les form modal
   ══════════════════════════════════════════════════════ */

const modal = document.getElementById('modal');
const modal_content = document.getElementById('modal_content');
const open_modal = document.getElementById('open_modal');
const overlay = document.getElementById('modal_overlay');

if (open_modal) {
    open_modal.addEventListener('click', (e) => {

        e.preventDefault();

        const form = document.getElementById('contact_form_wrap');

        if (!form) return;

        const formclone = form.cloneNode(true);

        modal_content.innerHTML = '';
        modal_content.appendChild(formclone);

        modal.classList.add('show-modal');
    });
}

if (overlay) {
    overlay.addEventListener('click', () => {
        modal.classList.remove('show-modal');
    });
}

/* ══════════════════════════════════════════════════════
   7. CARROUSEL PARTENAIRES — navigation manuelle centrée
   ══════════════════════════════════════════════════════ */

(function() {
    'use strict';

    const partnersTrack = document.querySelector('.partners-track');
    const partnersOuter = document.querySelector('.partners-carousel-outer');
    const prevBtn = document.querySelector('.partners-btn-prev');
    const nextBtn = document.querySelector('.partners-btn-next');

    if (!partnersTrack || !partnersOuter || !prevBtn || !nextBtn) return;

    const items = Array.from(partnersTrack.children);
    const config = {
        transitionDuration: 420,
        autoScrollDelay: 2800
    };

    const state = {
        currentIndex: Math.floor(items.length / 2),
        totalItems: items.length,
        itemWidth: 0,
        itemGap: 0,
        isTransitioning: false,
        isAutoScrolling: false,
        autoScrollInterval: null,
        resizeTimeout: null
    };

    function init() {
        partnersTrack.classList.add('manual');
        partnersTrack.style.animation = 'none';

        updateDimensions();
        updateActiveItem();
        updatePosition(true);
        startAutoScroll();

        prevBtn.addEventListener('click', () => {
            changeActive(-1);
            restartAutoScroll();
        });

        nextBtn.addEventListener('click', () => {
            changeActive(1);
            restartAutoScroll();
        });

        partnersOuter.addEventListener('mouseenter', stopAutoScroll);
        partnersOuter.addEventListener('mouseleave', restartAutoScroll);
        window.addEventListener('resize', handleResize);
    }

    function updateDimensions() {
        state.itemGap = parseFloat(getComputedStyle(partnersTrack).gap) || 0;
        state.itemWidth = items[0] ? items[0].getBoundingClientRect().width : 220;
    }

    function normalizeIndex(index) {
        return (index + state.totalItems) % state.totalItems;
    }

    function updateActiveItem() {
        items.forEach((item, index) => {
            item.classList.toggle('active', index === state.currentIndex);
        });
    }

    function getTranslateX() {
        const visibleCenter = (partnersOuter.clientWidth - state.itemWidth) / 2;
        return visibleCenter - state.currentIndex * (state.itemWidth + state.itemGap);
    }

    function updatePosition(skipTransition) {
        const translateX = getTranslateX();

        if (skipTransition) {
            partnersTrack.style.transition = 'none';
            partnersTrack.style.transform = `translateX(${translateX}px)`;
            requestAnimationFrame(() => {
                partnersTrack.style.transition = `transform ${config.transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
            });
            return;
        }

        state.isTransitioning = true;
        partnersTrack.style.transition = `transform ${config.transitionDuration}ms ease`;
        partnersTrack.style.transform = `translateX(${translateX}px)`;

        setTimeout(() => {
            state.isTransitioning = false;
        }, config.transitionDuration);
    }

    function startAutoScroll() {
        stopAutoScroll();
        state.isAutoScrolling = true;
        state.autoScrollInterval = setInterval(() => {
            changeActive(1);
        }, config.autoScrollDelay);
    }

    function stopAutoScroll() {
        state.isAutoScrolling = false;
        if (state.autoScrollInterval) {
            clearInterval(state.autoScrollInterval);
            state.autoScrollInterval = null;
        }
    }

    function restartAutoScroll() {
        stopAutoScroll();
        startAutoScroll();
    }

    function changeActive(step) {
        if (state.isTransitioning) return;

        state.currentIndex = normalizeIndex(state.currentIndex + step);
        updateActiveItem();
        updatePosition();
    }

    function handleResize() {
        clearTimeout(state.resizeTimeout);
        state.resizeTimeout = setTimeout(() => {
            updateDimensions();
            updatePosition(true);
        }, 100);
    }

    init();
})();


/* ══════════════════════════════════════════════════════
   8. SERVICES TOGGLE — ouvre / ferme les détails des services
   ══════════════════════════════════════════════════════ */
(function () {

    document.querySelectorAll('.sfc-toggle').forEach(function (bouton) {
        bouton.addEventListener('click', function () {
            var targetId = bouton.getAttribute('data-target');
            var details = document.getElementById(targetId);
            var isVisible = details.style.display !== 'none';

            if (isVisible) {
                details.style.display = 'none';
                bouton.innerHTML = 'Voir plus <i class="ri-arrow-down-s-line"></i>';
            } else {
                details.style.display = 'block';
                bouton.innerHTML = 'Voir moins <i class="ri-arrow-up-s-line"></i>';
            }
        });
    });

})();
