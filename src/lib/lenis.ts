import Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

export function scrollTo(target: number | string, offset = 0) {
  if (instance) {
    instance.scrollTo(target, { offset });
  } else {
    document.querySelector(String(target))?.scrollIntoView();
  }
}