import React from 'react';
import './Home.css';

// Importando as imagens que já temos
import trapperImg from '../../assets/images/trapper.png';
import dwightImg from '../../assets/images/dwight.png';
import sprintBurstImg from '../../assets/images/sprint-burst.png';
import heroBg from '../../assets/images/hero-background.jpg';

const Home: React.FC = () => {
  return (
    <main className="home-container-reimagined">
      {/* SEÇÃO 1: O MERGULHO NO NEVOEIRO */}
      <section className="hero-reimagined" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="hero-vignette"></div>
        <div className="hero-content-reimagined">
          <h1 className="glitch" data-text="BEM-VINDO AO NEVOEIRO">
            BEM-VINDO AO NEVOEIRO
          </h1>
          <p>A morte não é uma fuga.</p>
        </div>
        <div className="scroll-indicator">
          <span>ROLE PARA EXPLORAR</span>
          <div className="arrow"></div>
        </div>
      </section>

      {/* SEÇÃO 2: A INTRODUÇÃO À REALIDADE */}
      <section className="intro-section">
        <p>
          Dois mundos colidem. De um lado, o caçador implacável. Do outro, a presa desesperada.
          Ambos testados por uma força antiga e insondável. Aqui, as regras são simples: cace ou seja caçado.
        </p>
      </section>

      {/* SEÇÃO 3: AS DUAS FACES DA MOEDA */}
      <section className="roles-section">
        {/* CARD DO ASSASSINO */}
        <div className="role-card killer-card">
          <div className="role-image-container">
            <img src={trapperImg} alt="The Trapper" className="role-image" />
            <div className="role-image-overlay killer-overlay"></div>
          </div>
          <div className="role-content">
            <span className="role-subtitle">VOCÊ É O...</span>
            <h2 className="role-title">ASSASSINO</h2>
            <p className="role-description">
              Seu playground é o medo. Sua missão é sacrificar. Use poderes únicos e o próprio ambiente para garantir que ninguém escape com vida. A Entidade conta com você.
            </p>
            <a href="/killers" className="role-button">Conheça os Caçadores</a>
          </div>
        </div>

        {/* CARD DO SOBREVIVENTE */}
        <div className="role-card survivor-card">
          <div className="role-image-container">
            <img src={dwightImg} alt="Dwight Fairfield" className="role-image" />
            <div className="role-image-overlay survivor-overlay"></div>
          </div>
          <div className="role-content">
            <span className="role-subtitle">VOCÊ É O...</span>
            <h2 className="role-title">SOBREVIVENTE</h2>
            <p className="role-description">
              A esperança é sua arma e a cooperação sua única chance. Repare geradores, despiste o perigo e abra os portões para a liberdade. Cada segundo conta.
            </p>
            <a href="/survivors" className="role-button">Descubra os Fugitivos</a>
          </div>
        </div>
      </section>
      
      {/* SEÇÃO 4: A FERRAMENTA DE SOBREVIVÊNCIA */}
      <section className="perk-section">
         <div className="perk-content">
            <h2>A VANTAGEM DECISIVA</h2>
            <p>Em um jogo onde cada escolha pode ser a última, as Vantagens são o que separam os mortos dos vivos. Elas são fragmentos de poder, memórias de outras vidas, que podem reescrever as regras da sua realidade. Escolha com sabedoria.</p>
         </div>
         <div className="perk-showcase">
            <img src={sprintBurstImg} alt="Ícone da Vantagem Sprint Burst" className="perk-icon-showcase" />
            <div className="perk-rings">
              <div className="ring"></div>
              <div className="ring"></div>
              <div className="ring"></div>
            </div>
         </div>
      </section>
      
       {/* SEÇÃO 5: NOTÍCIAS (AINDA VAZIA) */}
       <section className="news-section-reimagined">
        <h2>TRANSMISSÕES DA ENTIDADE</h2>
        <div className="news-placeholder-reimagined">
          <p>// AGUARDANDO NOVAS DIRETIVAS...</p>
          <p>// DADOS SERÃO CARREGADOS EM BREVE.</p>
        </div>
      </section>

    </main>
  );
};

export default Home;