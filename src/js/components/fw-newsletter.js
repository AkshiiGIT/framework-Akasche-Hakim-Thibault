// Formulaire d'inscription avec messages d'erreur accessibles.
// <fw-newsletter>
//   <form>
//     <label for="email">…</label>
//     <p id="email-help">Par exemple : …</p>
//     <input id="email" type="email" required aria-describedby="email-help email-error">
//     <p class="newsletter__error" id="email-error"></p>
//     <p role="status"></p>
//   </form>
// </fw-newsletter>
//
// Sans JavaScript, le navigateur garde sa validation native (required,
// type="email"). Avec JavaScript :
// - nos messages remplacent les bulles natives, peu accessibles ;
// - le message dit quoi corriger (WCAG 3.3.1 et 3.3.3) ;
// - aria-invalid signale l'état, le CSS s'en sert pour le filet rouge ;
// - le focus revient sur le champ en erreur ;
// - role="status" annonce le succès sans déplacer le focus.
class FwNewsletter extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector("form");
    this.email = this.querySelector('input[type="email"]');
    this.error = this.querySelector(".newsletter__error");
    this.status = this.querySelector('[role="status"]');
    if (!this.form || !this.email || !this.error || !this.status) return;

    this.form.noValidate = true;

    this.form.addEventListener("submit", (event) => {
      // Pas de serveur : l'inscription est simulée
      event.preventDefault();
      this.status.textContent = "";

      if (!this.check()) {
        this.email.focus();
        return;
      }

      this.status.textContent = "Merci, votre inscription est enregistrée.";
      this.form.reset();
    });

    // Une fois signalée, l'erreur se corrige pendant la saisie
    this.email.addEventListener("input", () => {
      if (this.email.getAttribute("aria-invalid") === "true") this.check();
    });
  }

  check() {
    let message = "";

    if (this.email.validity.valueMissing) {
      message = "Saisissez votre adresse e-mail.";
    } else if (this.email.validity.typeMismatch) {
      message = "L'adresse doit contenir un @, comme prenom@exemple.fr.";
    }

    this.error.textContent = message;
    this.email.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
  }
}

customElements.define("fw-newsletter", FwNewsletter);
