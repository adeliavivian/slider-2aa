import { useState } from 'react'
import './App.css'
import Ysl1 from './assets/ysl1.avif'
import Ysl2 from './assets/ysl3.avif'
import Ysl3 from './assets/ysl2.avif'
import LogoYSL from './assets/yls-logo.png'
import LogoInsta from './assets/instagram.svg'
import LogoDiscord from './assets/discord.svg'
import LogoWhats from './assets/whatsapp.svg'
import Slider1 from './assets/YSL/1.jpg'
import Slider2 from './assets/YSL/2.jpg'
import Slider3 from './assets/YSL/3.jpg'
import Slider4 from './assets/YSL/4.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'
import 'swiper/css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
        {/* Aqui fica o SLIDER*/}
        <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper"
    >
      <SwiperSlide>
        <img src={Slider1} alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src={Slider2} alt="" />
      </SwiperSlide>
        
      <SwiperSlide>
      <img src={Slider3} alt="" />
      </SwiperSlide>

      <SwiperSlide>
      <img src={Slider4} alt="" />
      </SwiperSlide>
    </Swiper>

        </header>
        <section className="produtos">
          
          {/* Card 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Ysl1} alt="" className="img-card"/>
              <h2>Scarpins slingback DAKOTA em crepe de cetim</h2>
              <p className="desc">scarpins slingback com salto gatinho, meio salto anabela dourado, bico fino alongado e decorado com uma rosa quadrada dobrada à mão.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (1007)</p>
              <p className="preco">R$ 9 860</p>
              <p className="off">- 1%</p>
            </div>
          </a>

          {/* Card 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Ysl2} alt="" className="img-card"/>
              <h2>sandálias de plataforma ROSSY em couro envernizado</h2>
              <p className="desc">sandálias de plataforma com bico peep toe amendoado e salto bloco, possuem tira de tornozelo cruzada.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (1226)</p>
              <p className="preco">R$ 8 500</p>
              <p className="off">- 5%</p>
            </div>
          </a>

          {/* Card 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Ysl3} alt="" className="img-card"/>
              <h2>NIKI minibolsa em couro de cordeiro granulado</h2>
              <p className="desc">a versão mini da icônica NIKI.
Essa bolsa é prática, leve e conta com dois compartimentos principais e um bolso na parte detrás.
Há uma alça de corrente deslizante para usar no ombro ou atravessada.</p>
              <p className="classificacao"> <span>★ ★ ★ ★ ☆</span> (968)</p>
              <p className="preco">R$ 14 530</p>
              <p className="off">- 2%</p>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/gqOeWBxN4_Q?autoplay=1&mute=1&controls=0&loop=1&playlist=gqOeWBxN4_Q&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>

        </section>

        <footer>

          <img src={LogoYSL} alt="" className="logo-footer" />

          <div className="social-footer">
            <div className="icon-social">
              <a href="instagram.com/ysl//" target="_blank">
              <img src={LogoInsta} alt="" className="instagram" />
              </a>
            </div>
             <div className="icon-social">
              <a href="#" target="_blank">
                <img src={LogoDiscord} alt="" className="discord" />
              </a>
            </div>
              <div className="icon-social">
                <a href="#" target="_blank">
                  <img src={LogoWhats} alt="" className="whatsapp" />
                </a>
            </div>
          </div>

          <p className="txt-footer">
          </p>

        </footer>
      </main>
    </>
  )
}

export default App
