import React from 'react';

export const Footer: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerElement = document.querySelector('.main-header');
      const headerHeight = headerElement ? (headerElement as HTMLElement).offsetHeight : 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a 
              href="#home" 
              className="logo footer-logo"
              onClick={(e) => handleSmoothScroll(e, '#home')}
            >
              <img src="/assets/vh1.png" alt="VH Fitness Logo" className="logo-img" />
            </a>
            <p className="footer-tagline">A solução definitiva para quem não gosta de academias tradicionais. Movimento, energia e resultados reais.</p>
          </div>
          
          <div className="footer-links">
            <h4>Links Rápidos</h4>
            <ul>
              <li>
                <a href="#problema" onClick={(e) => handleSmoothScroll(e, '#problema')}>
                  O Problema
                </a>
              </li>
              <li>
                <a href="#diferenciais" onClick={(e) => handleSmoothScroll(e, '#diferenciais')}>
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#experiencia" onClick={(e) => handleSmoothScroll(e, '#experiencia')}>
                  A Experiência
                </a>
              </li>
              <li>
                <a href="#depoimentos" onClick={(e) => handleSmoothScroll(e, '#depoimentos')}>
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#localizacao" onClick={(e) => handleSmoothScroll(e, '#localizacao')}>
                  Localização
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contato</h4>
            <p>WhatsApp: <strong>(13) 98149-1430</strong></p>
            <p>Instagram: <a href="https://instagram.com/vhfitness" target="_blank" rel="noopener noreferrer" className="instagram-link">@vhfitness</a></p>
            <p>Endereço: Av. Tancredo Neves, 1120 - Guarujá-SP</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VH Fitness. Todos os direitos reservados. Desenvolvido para máxima performance.</p>
        </div>
      </div>
    </footer>
  );
};
