import styled from 'styled-components'
import { color } from '../../utils/color'

export const Main = styled.footer`
  background-color: ${color.black};
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: ${color.white};
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  padding: 1.5rem clamp(1rem, 5vw, 4rem);

  .name {
    font-size: 1.1rem;
    font-weight: 700;
  }

  .meta {
    font-size: 0.85rem;
    color: ${color.quarternary};
    opacity: 0.7;
  }

  ul {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 1.25rem;
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    font-size: 0.95rem;
    color: inherit;
    text-decoration: none;
    transition: color 120ms;
  }

  a:hover,
  a:focus-visible {
    color: ${color.orange};
  }

  img {
    height: 1.1rem;
    /* ícones são glifos pretos: inverte para aparecer no fundo escuro */
    filter: invert(1);
    opacity: 0.85;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;

    ul {
      flex-direction: column;
      gap: 0;
    }
  }
`
