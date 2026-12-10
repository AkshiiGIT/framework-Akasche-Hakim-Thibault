// Galerie : filtres, « Voir plus » et visionneuse accessibles.
// <fw-gallery class="gallery">
//   <div class="gallery__filters" role="group" aria-label="Filtrer les photos">
//     <button class="gallery__filter" type="button" aria-pressed="true" data-filter="all">Tout</button>
//     <button class="gallery__filter" type="button" aria-pressed="false" data-filter="interiors">Intérieurs</button>
//   </div>
//   <p class="visually-hidden" aria-live="polite" data-gallery-status></p>
//   <ul class="gallery__grid">
//     <li class="gallery__item" data-category="interiors">
//       <figure class="gallery__figure"><a class="gallery__link" href="grande-photo.webp">…</a></figure>
//     </li>
//     <li class="gallery__item gallery__item--extra" data-category="cuisine">…</li>
//   </ul>
//   <div class="gallery__more" data-gallery-more hidden>
//     <button class="button button--link" type="button">Voir plus</button>
//   </div>
//   <dialog class="lightbox">…</dialog>
// </fw-gallery>
//
// Sans JavaScript, le CSS masque les filtres, « Voir plus » reste caché
// (attribut hidden) et toutes les photos sont visibles : chaque
// vignette est un simple lien vers la grande photo. Avec JavaScript :
// - un filtre (aria-pressed) masque les photos des autres catégories
//   et annonce le résultat (« 4 photos affichées : Intérieurs ») ;
// - « Voir plus » affiche les photos --extra et y place le focus ;
// - un clic sur une vignette ouvre la visionneuse (<dialog> natif) ;
// - « Précédente » / « Suivante » et les flèches ← → parcourent les photos
//   visibles ; le compteur (aria-live) annonce « Photo 2 sur 6 » ;
// - Échap, « Fermer » ou un clic sur le fond referment, et le focus
//   revient sur la vignette de la photo affichée.
class FwGallery extends HTMLElement {
  connectedCallback() {
    this.grid = this.querySelector(".gallery__grid");
    this.items = [...this.querySelectorAll(".gallery__item")];
    this.filters = [...this.querySelectorAll(".gallery__filter")];
    this.status = this.querySelector("[data-gallery-status]");
    this.more = this.querySelector("[data-gallery-more]");
    this.dialog = this.querySelector(".lightbox");
    if (!this.grid || this.items.length === 0) return;

    this.setupFilters();
    this.setupMore();
    this.setupLightbox();
  }

  // Liens des vignettes réellement affichées, dans l'ordre du HTML
  visibleLinks() {
    return this.items
      .filter((item) => !item.hidden && item.checkVisibility())
      .map((item) => item.querySelector(".gallery__link"));
  }

  setupFilters() {
    this.filters.forEach((button) => {
      button.addEventListener("click", () => this.filter(button));
    });
  }

  filter(active) {
    const category = active.dataset.filter;
    this.filters.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === active));
    });
    this.items.forEach((item) => {
      item.hidden = category !== "all" && item.dataset.category !== category;
    });
    this.grid.classList.toggle("gallery__grid--filtered", category !== "all");

    const count = this.visibleLinks().length;
    if (this.status) {
      this.status.textContent = `${count} photos affichées : ${active.textContent.trim()}`;
    }
  }

  setupMore() {
    const extras = this.items.filter((item) =>
      item.classList.contains("gallery__item--extra"),
    );
    if (!this.more || extras.length === 0) return;

    this.more.hidden = false;
    this.more.querySelector("button")?.addEventListener("click", () => {
      this.dataset.expanded = "";
      this.more.hidden = true;
      // Le focus passe sur la première photo ajoutée (sinon il
      // serait perdu avec le bouton qui disparaît).
      const first = extras.find((item) => !item.hidden);
      (first?.querySelector(".gallery__link") ?? this.grid).focus();
    });
  }

  setupLightbox() {
    if (!this.dialog) return;
    this.figure = this.dialog.querySelector(".lightbox__figure");
    this.caption = this.dialog.querySelector(".lightbox__caption");
    this.count = this.dialog.querySelector(".lightbox__count");
    this.links = [];
    this.index = 0;

    this.items.forEach((item) => {
      const link = item.querySelector(".gallery__link");
      link?.addEventListener("click", (event) => {
        event.preventDefault();
        this.links = this.visibleLinks();
        this.show(this.links.indexOf(link));
        this.dialog.showModal();
      });
    });

    this.dialog
      .querySelector("[data-gallery-prev]")
      ?.addEventListener("click", () => this.show(this.index - 1));
    this.dialog
      .querySelector("[data-gallery-next]")
      ?.addEventListener("click", () => this.show(this.index + 1));

    this.dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") this.show(this.index - 1);
      if (event.key === "ArrowRight") this.show(this.index + 1);
    });

    // Un clic sur le fond (::backdrop) a pour cible le <dialog> lui-même
    this.dialog.addEventListener("click", (event) => {
      if (event.target === this.dialog) this.dialog.close();
    });

    this.dialog.addEventListener("close", () => {
      this.links[this.index]?.focus();
    });
  }

  // Affiche la photo n° index parmi les visibles (on boucle aux bouts)
  show(index) {
    const total = this.links.length;
    this.index = (index + total) % total;
    const link = this.links[this.index];

    // On reprend la <picture> de la vignette (AVIF + WebP) en
    // demandant au navigateur la plus grande version disponible.
    const picture = link.querySelector("picture").cloneNode(true);
    picture.querySelectorAll("source, img").forEach((element) => {
      element.setAttribute("sizes", "(min-width: 48rem) 40rem, 100vw");
    });
    const image = picture.querySelector("img");
    image.className = "lightbox__photo";
    image.removeAttribute("loading");
    image.removeAttribute("fetchpriority");

    this.figure.querySelector("picture")?.remove();
    this.figure.prepend(picture);

    // Légende : l'étiquette de la photo en surtitre (si elle en a
    // une), puis son texte alternatif.
    const parts = [];
    const label = link.closest(".gallery__figure").querySelector("figcaption");
    if (label) {
      const eyebrow = document.createElement("span");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = [...label.children].length
        ? [...label.children].map((part) => part.textContent.trim()).join(" — ")
        : label.textContent.trim();
      parts.push(eyebrow);
    }
    const text = document.createElement("span");
    text.textContent = image.alt;
    parts.push(text);
    this.caption.replaceChildren(...parts);

    this.count.textContent = `Photo ${this.index + 1} sur ${total}`;
  }
}

customElements.define("fw-gallery", FwGallery);
