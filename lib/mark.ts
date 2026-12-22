/**
 * The site's mark: half a wish (the dots), half a thing that exists (the solid side), after "I make the things I wish existed".
 * The solid side takes the colour given. The still version is app/icon.svg: change both together.
 */
export const markSvg = (color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a0a0b"/><g fill="#f1efe8"><circle cx="24.5" cy="52.5" r="4.2"/><circle cx="14.1" cy="44.5" r="4.2"/><circle cx="10.2" cy="32.0" r="4.2"/><circle cx="14.1" cy="19.5" r="4.2"/><circle cx="24.5" cy="11.5" r="4.2"/></g><path d="M32 6 A26 26 0 0 1 32 58 Z" fill="${color}"/></svg>`
