import React from 'react';

export const Diferenciais: React.FC = () => {
  return (
    <section className="section-padding blue-gradient-section" id="diferenciais">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">NOSSOS DIFERENCIAIS</div>
          <h2 className="section-title">O TREINO QUE VOCÊ <span className="highlight-white">REALMENTE VAI QUERER IR</span></h2>
          <p className="section-subtitle">Sem aparelhos chatos, sem rotina repetitiva e sem a frieza das academias comuns. Aqui, focamos no seu movimento e na energia do grupo.</p>
        </div>

        <div className="features-grid">
          {/* Card 1 */}
          <div className="feature-card reveal-on-scroll">
            <span className="feature-num">01</span>
            <h3>Treinos Funcionais Dinâmicos</h3>
            <p>Esqueça as fichas repetitivas. Cada dia preparamos um treino novo que trabalha força, fôlego e agilidade com movimentos naturais do seu corpo.</p>
          </div>

          {/* Card 2 */}
          <div className="feature-card reveal-on-scroll" data-delay="200">
            <span className="feature-num">02</span>
            <h3>Acompanhamento de Verdade</h3>
            <p>Nossos professores planejam a aula e acompanham você de perto do início ao fim, corrigindo a postura e adaptando a intensidade para o seu nível.</p>
          </div>

          {/* Card 3 */}
          <div className="feature-card reveal-on-scroll" data-delay="300">
            <span className="feature-num">03</span>
            <h3>Ambiente de Parceria</h3>
            <p>Um espaço leve, acolhedor e livre de julgamentos. O Guarujá finalmente tem um centro de treinamento onde todos se apoiam e sabem seu nome.</p>
          </div>

          {/* Card 4 */}
          <div className="feature-card reveal-on-scroll" data-delay="100">
            <span className="feature-num">04</span>
            <h3>Energia do Grupo</h3>
            <p>Treinar em equipe muda tudo. A motivação e a parceria da galera te ajudam a superar os limites e tornam a aula muito mais divertida.</p>
          </div>

          {/* Card 5 */}
          <div className="feature-card reveal-on-scroll" data-delay="200">
            <span className="feature-num">05</span>
            <h3>Resultados pro seu Dia</h3>
            <p>Foco em te dar força e fôlego para a vida real. Seja para surfar melhor no Guarujá, correr com os filhos na praia ou simplesmente viver sem dores.</p>
          </div>

          {/* Card 6 */}
          <div className="feature-card reveal-on-scroll" data-delay="300">
            <span className="feature-num">06</span>
            <h3>Aulas que Engajam</h3>
            <p>Música envolvente, dinâmica intensa e professores que te incentivam a sério. Você sai com o corpo cansado, mas com a cabeça renovada.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
