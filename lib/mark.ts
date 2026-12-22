/** The site's mark, an À, with its accent in the colour given. The still version is app/icon.svg: change both together. */
export const markSvg = (accent: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a0a0b"/><path d="M5.5 59 L28.5 23.5 H42.5 L56 59 H43.3 L40.9 51 H24.8 L19.3 59 Z M29.9 42.2 H38.2 L34.8 31.2 Z" fill="#f4f4f1" fill-rule="evenodd"/><path d="M12.5 4.5 H28.5 L39 18 H25.5 Z" fill="${accent}"/></svg>`
