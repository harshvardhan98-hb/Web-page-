import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_STUDIES, TESTIMONIALS, WEBSITE_PROJECTS } from '../data/portfolioData';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  filterCaseStudies,
  filterTestimonials,
  filterWebsiteProjects,
  validateContactForm,
  wrapCarouselIndex,
} from './portfolioLogic';

test('filterCaseStudies filters correctly by web and mobile categories', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, 'all').length, CASE_STUDIES.length);

  const webOnly = filterCaseStudies(CASE_STUDIES, 'web');
  assert.ok(webOnly.length > 0);
  assert.ok(webOnly.every((item) => item.category === 'web'));

  const mobileOnly = filterCaseStudies(CASE_STUDIES, 'mobile');
  assert.ok(mobileOnly.length > 0);
  assert.ok(mobileOnly.every((item) => item.category === 'mobile'));
});

test('filterWebsiteProjects filters suited website portfolio builds by specialty', () => {
  assert.equal(
    filterWebsiteProjects(WEBSITE_PROJECTS, 'all').length,
    WEBSITE_PROJECTS.length
  );

  const ecommerceOnly = filterWebsiteProjects(WEBSITE_PROJECTS, 'ecommerce');
  assert.ok(ecommerceOnly.length > 0);
  assert.ok(ecommerceOnly.every((item) => item.specialty === 'ecommerce'));

  const businessOnly = filterWebsiteProjects(WEBSITE_PROJECTS, 'business');
  assert.ok(businessOnly.length > 0);
  assert.ok(businessOnly.every((item) => item.specialty === 'business'));

  const saasOnly = filterWebsiteProjects(WEBSITE_PROJECTS, 'saas');
  assert.ok(saasOnly.length > 0);
  assert.ok(saasOnly.every((item) => item.specialty === 'saas'));
});

test('filterTestimonials filters client reviews accurately', () => {
  assert.equal(filterTestimonials(TESTIMONIALS, 'all').length, TESTIMONIALS.length);

  const mobileReviews = filterTestimonials(TESTIMONIALS, 'mobile');
  assert.ok(mobileReviews.length >= 2);
  assert.ok(mobileReviews.every((r) => r.category === 'mobile'));
});

test('wrapCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(wrapCarouselIndex(0, -1, 4), 3);
  assert.equal(wrapCarouselIndex(3, 1, 4), 0);
  assert.equal(wrapCarouselIndex(1, 2, 4), 3);
  assert.equal(wrapCarouselIndex(0, 1, 0), 0);
});

test('validateContactForm flags missing or invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    service: 'Web Platform',
    budget: '',
    details: 'Too short',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.budget);
  assert.ok(invalid.details);

  const valid = validateContactForm({
    name: 'Aarav Mehta',
    email: 'aarav@company.io',
    service: 'Mobile App (iOS & Android)',
    budget: '$3,500',
    details: 'Looking to build a fast customer mobile app with clean modern UI.',
  });
  assert.deepEqual(valid, {});
});

test('buildMailtoHref encodes recipient and inquiry fields properly', () => {
  const href = buildMailtoHref('harshvardhan99.hb@gmail.com', {
    name: 'Aarav Mehta',
    email: 'aarav@company.io',
    service: 'Web Platform',
    budget: '$3,500',
    details: 'New SaaS dashboard build.',
  });
  assert.ok(href.startsWith('mailto:harshvardhan99.hb@gmail.com?subject='));
  assert.ok(href.includes('Aarav%20Mehta'));
});

test('buildWhatsAppHref strips formatting and encodes inquiry details', () => {
  const href = buildWhatsAppHref('+917014747015', {
    name: 'Aarav Mehta',
    email: 'aarav@company.io',
    service: 'Mobile App',
    budget: '$3,500',
    details: 'Need iOS and Android build.',
  });
  assert.ok(href.startsWith('https://wa.me/917014747015?text='));
  assert.ok(href.includes('Aarav%20Mehta'));
});
