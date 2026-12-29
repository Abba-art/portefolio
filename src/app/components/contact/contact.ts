import {
  Component,
  ElementRef,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  OnDestroy,
  ChangeDetectorRef,
  inject,
  computed,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { AuroraBackgroundComponent } from '../aurora-background/aurora-background';
import { ThemeService } from '../../services/theme.service';
import { TRANSLATIONS } from '../../i18n/translations';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [FormsModule, AuroraBackgroundComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  isVisible = false;
  isSubmitting = false;
  isSuccess = false;

  formData = {
    name: '',
    email: '',
    message: '',
  };

  private readonly themeService = inject(ThemeService);
  readonly t = computed(() => TRANSLATIONS[this.themeService.lang()].contact);

  private isBrowser: boolean;
  private observer: IntersectionObserver | null = null;
  private submitTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private el: ElementRef<HTMLElement>,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      this.isVisible = true;
      return;
    }

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.isVisible = true;
            this.observer?.disconnect();
            this.cdr.detectChanges();
          }
        },
        { threshold: 0.15 }
      );
      this.observer.observe(this.el.nativeElement);
    } else {
      this.isVisible = true;
    }
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => {
        control.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    const emailTo = 'iabba1374@gmail.com';
    const subject = encodeURIComponent(`Nouvelle connexion de ${this.formData.name} depuis le Portfolio`);
    const body = encodeURIComponent(
      `Identité : ${this.formData.name}\n` +
        `Contact : ${this.formData.email}\n\n` +
        `Message :\n${this.formData.message}\n\n`
    );

    if (this.submitTimeout !== null) {
      clearTimeout(this.submitTimeout);
    }

    this.submitTimeout = setTimeout(() => {
      this.isSubmitting = false;
      this.isSuccess = true;
      this.submitTimeout = null;

      if (this.isBrowser) {
        window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
      }

      form.resetForm();
      this.cdr.detectChanges();
    }, 900);
  }

  resetForm(): void {
    this.isSuccess = false;
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.observer?.disconnect();
    }
    if (this.submitTimeout !== null) {
      clearTimeout(this.submitTimeout);
      this.submitTimeout = null;
    }
  }
}
