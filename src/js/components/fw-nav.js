// Menu mobile accessible.
// <fw-nav>
//   <button class="nav__toggle" type="button" aria-controls="nav-list" aria-expanded="false">
//     <svg aria-hidden="true" focusable="false">…</svg>
//     <span class="visually-hidden">Navigation</span>
//   </button>
//   <ul class="nav__list" id="nav-list">…</ul>
// </fw-nav>
//
// Sans JavaScript, la media query (scripting: none) cache le bouton et
// laisse la liste visible. Avec JavaScript :
// - le bouton annonce son état avec aria-expanded ;
// - le CSS affiche ou masque la liste selon cet attribut ;
// - Échap ferme le menu et rend le focus au bouton ;
// - le menu se ferme quand le focus quitte la navigation.
// Au-delà du point de rupture md, le CSS cache le bouton et
// affiche la liste quoi que vaille aria-expanded.
class FwNav extends HTMLElement {
  connectedCallback() {
    this.toggle = this.querySelector(".nav__toggle");
    if (!this.toggle) return;

    this.setOpen(false);

    this.toggle.addEventListener("click", () => {
      this.setOpen(!this.isOpen());
    });

    this.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.isOpen()) {
        this.setOpen(false);
        this.toggle.focus();
      }
    });

    // relatedTarget = l'élément qui reçoit le focus ensuite
    this.addEventListener("focusout", (event) => {
      if (!this.contains(event.relatedTarget)) this.setOpen(false);
    });
  }

  isOpen() {
    return this.toggle.getAttribute("aria-expanded") === "true";
  }

  setOpen(open) {
    this.toggle.setAttribute("aria-expanded", String(open));
  }
}

customElements.define("fw-nav", FwNav);
