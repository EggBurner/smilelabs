@import "tailwindcss";

/* next/font exposes --font-jakarta, so this block must use "inline" */
@theme inline {
  --font-sans: var(--font-jakarta), ui-sans-serif, system-ui, sans-serif;
}

@theme {
  /* ---------- Brand: teal ---------- */
  --color-teal-50:  #F0FAFA;
  --color-teal-100: #D5F2F1;
  --color-teal-200: #AAE4E3;
  --color-teal-300: #74CFCE;
  --color-teal-400: #3DB5B5;
  --color-teal-500: #1F9A9B;
  --color-teal-600: #167D80; /* primary, white text = 4.9:1 */
  --color-teal-700: #146366; /* hover, 7.0:1 */
  --color-teal-800: #134F52;
  --color-teal-900: #123F42;

  /* ---------- Neutrals (cool grey) ---------- */
  --color-neutral-0:   #FFFFFF;
  --color-neutral-50:  #F7F9FA;
  --color-neutral-100: #EEF2F3;
  --color-neutral-200: #DDE4E6;
  --color-neutral-300: #C3CDD0;
  --color-neutral-400: #94A3A8;
  --color-neutral-500: #5F747B; /* muted text, 4.9:1 on white */
  --color-neutral-600: #475A60;
  --color-neutral-700: #33434A;
  --color-neutral-800: #202C31;
  --color-neutral-900: #121A1D; /* body text */

  /* ---------- Status ---------- */
  --color-success-bg:   #E8F5EE;
  --color-success-text: #1E6B47;
  --color-warning-bg:   #FFF4E0;
  --color-warning-text: #8A5200;
  --color-danger-bg:    #FDECEA;
  --color-danger-text:  #B42318;  /* emergency banner + form errors */
  --color-danger-solid: #C0281B;

  /* ---------- Semantic aliases (use these in components) ---------- */
  --color-bg:            var(--color-neutral-0);
  --color-surface:       var(--color-neutral-50);   /* section bands, cards */
  --color-surface-tint:  var(--color-teal-50);      /* highlight sections */
  --color-border:        var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-300);
  --color-border-input:  #7E8F95;                  /* form control edges, 3.4:1 on white (WCAG 1.4.11) */
  --color-text:          var(--color-neutral-900);
  --color-text-muted:    var(--color-neutral-500);
  --color-primary:       var(--color-teal-600);
  --color-primary-hover: var(--color-teal-700);
  --color-on-primary:    #FFFFFF;
  --color-focus:         var(--color-teal-600);

  /* ---------- Type scale ---------- */
  --text-xs:   0.75rem;   --text-xs--line-height:   1.5;
  --text-sm:   0.875rem;  --text-sm--line-height:   1.5;
  --text-base: 1rem;      --text-base--line-height: 1.65;
  --text-lg:   1.125rem;  --text-lg--line-height:   1.6;
  --text-xl:   1.25rem;   --text-xl--line-height:   1.5;
  --text-2xl:  1.5rem;    --text-2xl--line-height:  1.35;
  --text-3xl:  1.875rem;  --text-3xl--line-height:  1.25;
  --text-4xl:  clamp(2rem, 1.4rem + 2.4vw, 2.75rem);   --text-4xl--line-height: 1.15;
  --text-5xl:  clamp(2.5rem, 1.6rem + 3.6vw, 3.75rem); --text-5xl--line-height: 1.08; /* hero */

  --font-weight-normal:    400;
  --font-weight-medium:    500;
  --font-weight-semibold:  600;
  --font-weight-bold:      700;
  --tracking-tight:  -0.02em;  /* headings 3xl and up */

  /* ---------- Radius ---------- */
  --radius-sm: 6px;    /* badges, inputs' inner elements */
  --radius-md: 10px;   /* buttons, inputs */
  --radius-lg: 16px;   /* cards */
  --radius-xl: 24px;   /* hero image, large panels */

  /* ---------- Shadows (flat and soft, no color glow) ---------- */
  --shadow-sm: 0 1px 2px rgb(18 26 29 / 0.06);
  --shadow-md: 0 4px 12px rgb(18 26 29 / 0.08);
  --shadow-lg: 0 12px 32px rgb(18 26 29 / 0.10);

  /* ---------- Layout ---------- */
  --container-page: 72rem;   /* 1152px */
  --container-prose: 40rem;  /* privacy/legal text */
}

/* Non-@theme tokens */
:root {
  --space-section: clamp(4rem, 3rem + 5vw, 7rem);  /* vertical padding between sections */
  --space-gutter:  clamp(1rem, 0.5rem + 2vw, 2rem);
  --tap-min: 44px;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --z-bottom-bar: 40;
  --z-nav: 50;
  --z-toast: 60;
}

@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 0ms; --dur-base: 0ms; }
}

/* Focus: visible on everything interactive */
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}