import Header from '../../components/Header'
import Footer from '../../components/Footer'
import project_converter from '../../images/Converter-Cash.jpg'
import searchcep from '../../images/SearchCep.jpg'
import Post from '../../components/Card'
import { color } from '../../utils/color'
import { Main } from './style'

export default function Project() {
  return (
    <Main>
      <Header />
      <main className="cards">
        <Post
          img={project_converter}
          alt="Tela do Converter Cash"
          span="Converter Cash"
          link="https://converter-cash.vercel.app/"
          background={color.green}
        />

        <Post
          img={searchcep}
          alt="Tela do Procurador de CEP"
          span="Procurador de CEP"
          link="https://search-cep-gamma.vercel.app/"
          background={color.yellow}
          textColor={color.black}
        />
      </main>
      <Footer />
    </Main>
  )
}
