const selectors = 'main, footer, .site-header, .scrolled-header'

export function setBackgroundInert(inert: boolean, includeHeader = true) {
  document.querySelectorAll<HTMLElement>(selectors).forEach((element) => {
    if (!includeHeader && element.classList.contains('site-header')) return
    element.inert = inert
    if (inert) element.setAttribute('aria-hidden', 'true')
    else element.removeAttribute('aria-hidden')
  })
}
