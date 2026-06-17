import { Component, ElementRef, HostListener, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AuroraBackgroundComponent } from "../aurora-background/aurora-background";

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule, AuroraBackgroundComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent implements OnDestroy {
  isVisible = false;
  private isBrowser: boolean;

  formData = {
    name: '',
    email: '',
    message: ''
  };

  isSubmitting = false;
  isSuccess = false;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser || this.isVisible) return;
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
      this.isVisible = true;
    }
  }

  onSubmit(form: NgForm) {
    // 1. VÉRIFICATION STRICTE : Si invalide, on marque tout en rouge
    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    // 2. COMPILATION DES DONNÉES
    // On encode le texte pour que les espaces et retours à la ligne soient acceptés par l'URL
    const emailTo = 'iabba1374@gmail.com';
    const subject = encodeURIComponent(`Nouvelle connexion de ${this.formData.name} depuis le Portfolio`);
    const body = encodeURIComponent(
      `-- PROTOCOLE DE CONNEXION INITIALISÉ --\n\n` +
      `Identité : ${this.formData.name}\n` +
      `Contact : ${this.formData.email}\n\n` +
      `Message :\n${this.formData.message}\n\n` +
      `---------------------------------------`
    );

    // 3. SIMULATION UX : Petit temps de "calcul" pour l'effet Tech
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSuccess = true;

      // 4. REDIRECTION VERS L'APPLICATION MAIL NATIVE
      if (this.isBrowser) {
        window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
      }

      // On nettoie le formulaire en arrière-plan
      form.resetForm();
    }, 1500);
  }

  resetForm() {
    this.isSuccess = false;
  }

  ngOnDestroy() {}
}
