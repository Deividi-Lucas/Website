import styled from 'styled-components'

export const Card = styled.div`
  height: min-content;
  display: flex;
  flex-direction: column;
  padding: 2.2rem;
  margin: 1rem;
  border-radius: 4rem 1rem;

  a {
    gap: 1rem;
    display: flex;
    flex-direction: column;
    text-decoration: none;
  }

  img {
    height: 6rem;
    border-radius: 2rem 1rem;
    transition: transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  a:hover img,
  a:focus-visible img {
    transform: scale(1.08);
  }

  span {
    font-weight: 600;
    text-align: center;
  }

  a:hover span,
  a:focus-visible span {
    text-decoration: underline;
  }
`
