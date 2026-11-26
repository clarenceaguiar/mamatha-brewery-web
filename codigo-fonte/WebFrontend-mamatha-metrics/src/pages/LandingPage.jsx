import React, { useEffect, useState, useCallback } from "react";
import "./LandingPage.css";
import MamathaLogo from "../assets/Images/MamathaFavicon-removebg.png";
import MamathaBackGround from "../assets/Images/cerveja.jpg";
import CervejaAmericanLager from "../assets/Images/CervejaAmericanLager.jpg";
import CervejaCombo from "../assets/Images/CervejaCombo.jpg";
import CervejaIpaPiscina from "../assets/Images/CervejaIpaPiscina.jpg";
import CervejaIpaPraia from "../assets/Images/CervejaIpaPraia.jpg";
import CervejaKit from "../assets/Images/CervejaKit.jpg";

const carouselData = [
  { src: CervejaKit, alt: "Kit", text: "Kit Artesanal – 1 Session Ipa (lata), 1 American Lager (lata) e 1 Session Ipa (garrafa)" },
  { src: CervejaIpaPiscina, alt: "Session Ipa", text: "IPA Artesanal – Amargor equilibrado e aroma marcante de lúpulo." },
  { src: CervejaAmericanLager, alt: "American Lager", text: "American Lager – Clara, leve, refrescante, com sabor neutro e baixo amargor" },
  { src: CervejaCombo, alt: "combo", text: "Experimente nossa variedade de cervejas" },
];
const totalSlides = carouselData.length;

const LandingPage = () => {
  // Use 'useState' para controlar qual slide está ativo
  const [currentIndex, setCurrentIndex] = useState(0);

  // Função para mudar o slide: 1 para próxima, -1 para anterior
  const goToSlide = useCallback((step) => {
    setCurrentIndex(prevIndex => (prevIndex + step + totalSlides) % totalSlides);
  }, []);

  // Efeito para carrossel automático
  useEffect(() => {
    const interval = setInterval(() => {
      goToSlide(1);
    }, 4000); 

    return () => clearInterval(interval);
  }, [goToSlide]);

  useEffect(() => {
    const sections = document.querySelectorAll(
      ".sobre, .carrossel, .contato, .mapa"
    );

    function revealOnScroll() {
      const windowHeight = window.innerHeight;
      sections.forEach((section) => {
        const position = section.getBoundingClientRect().top;
        if (position < windowHeight - 100) {
          section.classList.add("visible");
        }
      });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    const handleScroll = () => {
      const topbar = document.querySelector(".topbar");
      if (window.scrollY > 50) {
        topbar.classList.add("scrolled");
      } else {
        topbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", revealOnScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Obtém o índice do slide anterior e próximo
  const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  const nextIndex = (currentIndex + 1) % totalSlides;

  return (
    <div className="home-container">
      <header className="topbar">
        <div className="topbar-content">
          <img src={MamathaLogo} alt="Logo Mamatha Brewery" className="logo" />
          <h1>Mamatha Brewery</h1>
        </div>
      </header>

      <main>
      <section className="sobre">
        <div className="sobre-texto">
          <h2>Nossa História</h2>
          <p>
            A <strong>Mamatha Brewery</strong> nasceu em 2014, quando quatro amigos decidiram
            produzir sua própria cerveja artesanal. A brincadeira ganhou força e,
            dois anos depois, a empresa foi criada e a marca Mamatha Brewery registrada,
            levando o sobrenome dos seus fundadores.<br /><br />

            Com o crescimento natural do projeto, iniciamos a construção da nossa fábrica
            no bairro São Geraldo, em Belo Horizonte. Nesse caminho, acumulamos prêmios
            em vários concursos, sempre mantendo o compromisso com um chopp 100% artesanal
            e ingredientes de alta qualidade.<br /><br />

            Nossa essência une tradição cervejeira e inovação, criando rótulos pensados
            para transformar encontros simples em momentos especiais. Crescemos com
            cuidado para nunca perder aquilo que nos trouxe até aqui: qualidade, autenticidade
            e paixão pelo que fazemos.
          </p>
        </div>

        <img src={MamathaBackGround} alt="Cervejaria Mamatha Brewery" />
      </section>

        <section className="carrossel">
          <h2>Nossos Produtos</h2>
          <div className="carrossel-container">
            
            <button className="prev" onClick={() => goToSlide(-1)}>
              &#10094;
            </button>
            
            <div className="slides-display">
                
                <div className="slide-side">
                    <img src={carouselData[prevIndex].src} alt={carouselData[prevIndex].alt} className="mini-slide" />
                </div>

                <div className="slide-main">
                    <img src={carouselData[currentIndex].src} alt={carouselData[currentIndex].alt} />
                    <p>
                        <strong>{carouselData[currentIndex].text.split(' – ')[0]}</strong> – {carouselData[currentIndex].text.split(' – ')[1] || carouselData[currentIndex].text}
                    </p>
                </div>
                
                <div className="slide-side">
                    <img src={carouselData[nextIndex].src} alt={carouselData[nextIndex].alt} className="mini-slide" />
                </div>
            </div>

            <button className="next" onClick={() => goToSlide(1)}>
              &#10095;
            </button>

          </div>
        </section>

          <section className="contato">
            <h2>Entre em contato</h2>
            <br />
            <p>e descubra mais sobre nossos produtos e eventos.<br></br> Peça agora sua proxima cerveja ou chopp !!!</p>
            
            <div className="contato-details">
                <span className="contact-item">contato@mamathabrewery.com.br</span>
                <span className="contact-item">(31) 99610-7082</span>
            </div>

            <a href="https://wa.me/5531996107082" target="_blank" rel="noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                alt="WhatsApp"
              />
              Conversar no WhatsApp
            </a>
          </section>

        <section className="mapa">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.560961471361!2d-43.8952374!3d-19.9007524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69bb9f0db0adf%3A0xe074bf2f920a7b1a!2sRua%20Potomaio%2C%20687%20-%20S%C3%A3o%20Geraldo%2C%20Belo%20Horizonte%20-%20MG%2C%2030120-010!5e0!3m2!1spt-BR!2sbr!4v1761170336609!5m2!1spt-BR!2sbr"
            allowFullScreen
            loading="lazy"
            title="Localização Mamatha Brewery"
          ></iframe>

          <div className="mapa-info">
            <h3>Venha nos visitar</h3>
            <p>
              Rua Potomaio, 687 - São Geraldo
              <br />
              Belo Horizonte - MG
              <br />
              CEP 30120-010
            </p>
          </div>
        </section>
      </main>

      <footer>© 2025 Mamatha Brewery. Todos os direitos reservados.</footer>
    </div>
  );
};

export default LandingPage;