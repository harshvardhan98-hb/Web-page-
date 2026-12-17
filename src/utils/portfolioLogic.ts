import type {
  CaseStudy,
  ProjectCategory,
  Testimonial,
  WebsiteProject,
  WebsiteSpecialty,
} from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  budget?: string;
  details?: string;
}

export function filterCaseStudies(
  studies: CaseStudy[],
  category: ProjectCategory
): CaseStudy[] {
  if (category === 'all') {
    return studies;
  }
  return studies.filter((item) => item.category === category);
}

export function filterWebsiteProjects(
  projects: WebsiteProject[],
  specialty: WebsiteSpecialty
): WebsiteProject[] {
  if (specialty === 'all') {
    return projects;
  }
  return projects.filter((project) => project.specialty === specialty);
}

export function filterTestimonials(
  reviews: Testimonial[],
  category: ProjectCategory
): Testimonial[] {
  if (category === 'all') {
    return reviews;
  }
  return reviews.filter((review) => review.category === category);
}

export function wrapCarouselIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % total + total) % total;
}

export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.budget.trim()) {
    errors.budget = 'Please share an estimated budget range.';
  }

  if (!input.details.trim() || input.details.trim().length < 15) {
    errors.details = 'Please describe your project goals (at least 15 characters).';
  }

  return errors;
}

export function buildMailtoHref(
  recipientEmail: string,
  input: ContactFormInput
): string {
  const subject = encodeURIComponent(
    `[Eye webstudio Inquiry] ${input.service} — ${input.name.trim()}`
  );
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nService: ${input.service}\nProposed Budget: ${input.budget.trim()}\n\nProject Details:\n${input.details.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function buildWhatsAppHref(
  phoneDigits: string,
  input: ContactFormInput
): string {
  const cleanNumber = phoneDigits.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(
    `Hello Harshvardhan,\n\nI'd like to discuss a project with Eye webstudio.\nName: ${input.name.trim()}\nEmail: ${input.email.trim()}\nService: ${input.service}\nBudget: ${input.budget.trim()}\nDetails: ${input.details.trim()}`
  );
  return `https://wa.me/${cleanNumber}?text=${message}`;
}
