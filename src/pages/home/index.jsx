import './style.scss'
import Header from '../../components/Header'
import perfil_photo from '../../images/deividi_page.jpg'
import { About, Main } from './style'
import Footer from '../../components/Footer'
import { color } from '../../utils/color'
export default function Home() {
  return (
    <div className="main_container">
      <Header />
      <Main>
        <div style={{ textShadow: '1px 3px 0.5rem black' }}>
          <img src={perfil_photo} alt="Foto de Deividi Lucas" className="perfil-main" />
          <h1>Deividi Lucas</h1>
          <p className="location">De Cuiabá-MT</p>
        </div>
        <About
          style={{
            color: `${color.quarternary}`
          }}
        >
          <h2>Sobre mim</h2>
          <p>
            Olá, sou Deividi Lucas, brasileiro, e tenho atualmente 20 anos.
            Trabalho como Auxiliar Administrativo em uma empresa do ramo da
            engenharia, lidando com infraestrutura de rede e sistemas de
            automação.
          </p>
          <p>
            Meu interesse por programação começou em 2021, em um evento escolar
            do ensino médio, onde foi apresentada uma faculdade na área de
            tecnologia da informação e sua grade curricular, que incluía
            programação e a linguagem Python. Desde dezembro de 2021 venho
            estudando programação.
          </p>
          <p>
            Python foi a primeira linguagem com a qual tive contato, porém não
            mantive os estudos por muito tempo. Nessa caminhada, decidi me
            aprofundar no Front-end, por indicação de um colega de trabalho.
            Hoje sigo estudando Front-end e desenvolvendo com HTML, CSS e
            JavaScript.
          </p>

          <h2>Objetivo</h2>
          <p>
            Meu objetivo é trabalhar na área de programação, movido pelo
            interesse em tecnologia e pela curiosidade. Estou pronto para novos
            desafios.
          </p>
        </About>
      </Main>
      <Footer />
    </div>
  )
}
