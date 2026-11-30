import { createGlobalStyle } from 'styled-components'
import fundo from '../../images/plano_de_fundo_main.jpg'

export const GlobalStyle = createGlobalStyle`
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;

}

body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background-color: black;
}

a:focus-visible {
  outline: 2px solid #e69500;
  outline-offset: 4px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
  }
  img:hover, a:hover img, a:focus-visible img {
    transform: none !important;
  }
}

/* fundo fixo e desfocado cobrindo toda a altura da página */
body::before {
  content: '';
  position: fixed;
  inset: -1rem;
  z-index: -1;
  background: url(${fundo}) center / cover no-repeat;
  filter: blur(0.5rem);
}

`
