/* ══════════════════════════════════════════════════════
   FORM MODAL — formulaire devis centralisé
   S'auto-injecte dans toutes les pages via main.js
   ══════════════════════════════════════════════════════ */

(function () {

    /* ── 1. HTML du modal injecté dynamiquement ── */
    const modalHTML = `
    <div class="modal" id="modal">
        <div class="modal-overlay" id="modal_overlay"></div>
        <div class="modal-content" id="modal_content">

            <button class="modal-close-btn" id="modal_close_btn" aria-label="Fermer">
                <i class="ri-close-large-line"></i>
            </button>

            <div class="contact-form-wrap" style="border:none; padding:0;">
                <div class="formContent" id="modal_form_content">

                    <div class="form-type-selection">
                        <div class="radio-option">
                                <input type="radio" id="radio_devis" name="form_type" value="devis" checked>
                                <label for="radio_devis">Demander un devis</label>
                        </div>
                        <div class="radio-option">
                            <input type="radio" id="radio_demande" name="form_type" value="demande">
                            <label for="radio_demande">Demande produit</label>
                        </div>
                    </div>

                    <h2 class="contact-form-title" id="form_title">Sélectionnez un type de formulaire</h2>
                    <p class="contact-form-sub">Tous les champs marqués * sont obligatoires. Réponse sous 2h ouvrées.</p>

                    <h2 class="contact-form-title" id="form_title">Demander un devis</h2>
                    <p class="contact-form-sub">Tous les champs marqués * sont obligatoires. Réponse sous 2h ouvrées.</p>

                    <form class="contact-form" id="contact_form_modal" novalidate>
                        <div class="form-grid">

                            <div class="form-group">
                                <label class="form-label">Prénom *</label>
                                <input class="form-control" type="text" id="m_prenom" name="prenom" placeholder="Jean" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Nom *</label>
                                <input class="form-control" type="text" id="m_nom" name="nom" placeholder="Dupont" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Email *</label>
                                <input class="form-control" type="email" id="m_email" name="email" placeholder="jean@entreprise.com" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Téléphone</label>
                                <input class="form-control" type="tel" id="m_telephone" name="telephone" placeholder="+237 600 000 000">
                            </div>

                            <div class="form-group form-group-full" id="entreprise_group">
                                <label class="form-label">Entreprise</label>
                                <input class="form-control" type="text" id="m_entreprise" name="entreprise" placeholder="Nom de votre entreprise">
                            </div>

                            <div class="form-group form-group-full">
                                <label class="form-label">Service concerné *</label>
                                <select class="form-control" id="m_service" name="service" required>
                                    <option value="" disabled selected>Sélectionnez un service…</option>
                                    <option value="reseau">Infrastructure Réseau</option>
                                    <option value="securite">Cybersécurité</option>
                                    <option value="cloud">Cloud &amp; Virtualisation</option>
                                    <option value="maintenance">Maintenance &amp; Support</option>
                                    <option value="cablage">Câblage Structuré</option>
                                    <option value="audit">Audit &amp; Conseil</option>
                                    <option value="batiment">Bâtiment intelligent</option>
                                    <option value="gps">GSM / GPS intelligentes</option>
                                    <option value="autre">Autre</option>
                                </select>
                            </div>

                            <div class="form-group form-group-full" id="equipement_group" style="display:none;">
                                <label class="form-label">Nom de l'équipement *</label>
                                <input class="form-control" type="text" id="m_equipement" name="equipement" placeholder="Nom de l'équipement" required>
                            </div>

                            <div class="form-group" id="quantite_group" style="display:none;">
                                <label class="form-label">Quantité *</label>
                                <input class="form-control" type="number" id="m_quantite" name="quantite" placeholder="1" min="1" required>
                            </div>

                            <div class="form-group form-group-full">
                                <label class="form-label">Message *</label>
                                <textarea class="form-control" id="m_message" name="message" placeholder="Décrivez votre projet ou votre besoin…" required></textarea>
                            </div>

                            <div class="form-group form-group-full">
                                <button type="submit" class="form-submit">
                                    <i class="ri-send-plane-line"></i> Envoyer le message
                                </button>
                            </div>

                        </div>
                    </form>

                </div>

                <!-- Message succès -->
                <div class="form-success" id="modal_form_success">
                    <div class="form-success-icon">✅</div>
                    <h3 class="form-success-title">Message envoyé !</h3>
                    <p class="form-success-desc">Merci pour votre message. Notre équipe vous répondra dans les 2 heures suivantes en jours ouvrés.</p>
                </div>

            </div>
        </div>
    </div>`;

    /* Injecte le modal juste avant </body> */
    document.body.insertAdjacentHTML('beforeend', modalHTML);


    /* ── 2. Références ── */
    const modal       = document.getElementById('modal');
    const overlay     = document.getElementById('modal_overlay');
    const closeBtn    = document.getElementById('modal_close_btn');
    const modalForm   = document.getElementById('contact_form_modal');
    const modalSuccess = document.getElementById('modal_form_success');
    const formContent  = document.getElementById('modal_form_content');
    const formTitle    = document.getElementById('form_title');
    const entrepriseGroup = document.getElementById('entreprise_group');
    const equipementGroup = document.getElementById('equipement_group');
    const quantiteGroup = document.getElementById('quantite_group');
    const radioDevis = document.getElementById('radio_devis');
    const radioDemandeProduit = document.getElementById('radio_demande');


    /* ── 3. Fonctions ouverture / fermeture ── */
    function ouvrirModal() {
        modal.classList.add('show-modal');
        document.body.style.overflow = 'hidden'; /* bloque le scroll de la page */
        // Afficher le formulaire avec les radios
        formContent.style.display = 'block';
        modalSuccess.classList.remove('show');
        // Par défaut, devis sélectionné
        radioDevis.checked = true;
        formTitle.textContent = 'Demander un devis';
        entrepriseGroup.style.display = 'block';
        equipementGroup.style.display = 'none';
        quantiteGroup.style.display = 'none';
        document.getElementById('m_equipement').required = false;
        document.getElementById('m_quantite').required = false;
        document.getElementById('m_entreprise').required = false;
    }

    function fermerModal() {
        modal.classList.remove('show-modal');
        document.body.style.overflow = '';
    }


    /* ── 4. Déclencheurs d'ouverture ── */
    /* Cible tous les boutons "devis gratuit" de la navbar sur chaque page */
    document.querySelectorAll('.navbar-cta, #open_modal').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            ouvrirModal();
        });
    });

    /* Radios de choix de formulaire */
    if (radioDevis) {
        radioDevis.addEventListener('change', function () {
            if (this.checked) {
                formTitle.textContent = 'Demander un devis';
                entrepriseGroup.style.display = 'block';
                equipementGroup.style.display = 'none';
                quantiteGroup.style.display = 'none';
                document.getElementById('m_equipement').required = false;
                document.getElementById('m_quantite').required = false;
                document.getElementById('m_entreprise').required = false;
            }
        });
    }

    if (radioDemandeProduit) {
        radioDemandeProduit.addEventListener('change', function () {
            if (this.checked) {
                formTitle.textContent = 'Demande produit';
                entrepriseGroup.style.display = 'none';
                equipementGroup.style.display = 'block';
                quantiteGroup.style.display = 'block';
                document.getElementById('m_equipement').required = true;
                document.getElementById('m_quantite').required = true;
                document.getElementById('m_entreprise').required = false;
            }
        });
    }

    /* Fermeture */
    if (overlay)  overlay.addEventListener('click', fermerModal);
    if (closeBtn) closeBtn.addEventListener('click', fermerModal);

    /* Fermeture avec la touche Échap */
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') fermerModal();
    });


    /* ── 5. Envoi du formulaire via EmailJS ── */
    if (modalForm) {
        modalForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const btn = modalForm.querySelector('.form-submit');
            btn.textContent = 'Envoi en cours...';
            btn.disabled    = true;

            const params = {
                prenom:     document.getElementById('m_prenom').value,
                nom:        document.getElementById('m_nom').value,
                email:      document.getElementById('m_email').value,
                telephone:  document.getElementById('m_telephone').value,
                entreprise: document.getElementById('m_entreprise').value,
                service:    document.getElementById('m_service').value,
                equipement: document.getElementById('m_equipement').value,
                quantite:   document.getElementById('m_quantite').value,
                message:    document.getElementById('m_message').value,
                type_form:  formTitle.textContent // Pour différencier le type
            };

            emailjs.send('service_qe2qirh', 'template_j5mbz2u', params, 'JUBSRGO13LS_aPiCk')
                .then(function () {

                    /* Affiche le succès */
                    setTimeout(function () {
                        formContent.style.display = 'none';
                        modalSuccess.classList.add('show');
                    }, 400);

                    /* Réinitialise et ferme après 4s */
                    setTimeout(function () {
                        modalForm.reset();
                        formContent.style.display = '';
                        btn.textContent = 'Envoyer le message';
                        btn.disabled    = false;
                        modalSuccess.classList.remove('show');
                        fermerModal();
                    }, 4500);

                }, function (err) {
                    console.error('Erreur EmailJS :', err);
                    alert('Une erreur est survenue. Veuillez réessayer plus tard.');
                    btn.textContent = 'Envoyer le message';
                    btn.disabled    = false;
                });
        });
    }

})();