import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('overflow-hidden');
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    closeMenu();
    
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
    <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <a 
          href="#home" 
          className="logo" 
          id="header-logo" 
          onClick={(e) => handleSmoothScroll(e, '#home')}
        >
          <img src="/assets/vh1.png" alt="VH Fitness Logo" className="logo-img" />
        </a>
        
        <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`} id="main-navigation">
          <ul>
            <li>
              <a href="#problema" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#problema')}>
                O Problema
              </a>
            </li>
            <li>
              <a href="#diferenciais" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#diferenciais')}>
                Diferenciais
              </a>
            </li>
            <li>
              <a href="#experiencia" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#experiencia')}>
                A Experiência
              </a>
            </li>
            <li>
              <a href="#depoimentos" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#depoimentos')}>
                Depoimentos
              </a>
            </li>
            <li>
              <a href="#localizacao" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#localizacao')}>
                Localização
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="header-cta">
          <a 
            href="https://agendamento.nextfit.com.br/5171210c-d7b0-49ff-be04-3d97efe1a8e9?utm_source=ig&utm_medium=social&utm_content=link_in_bio" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-sm"
            id="btn-nav-cta"
          >
            Aula Experimental
          </a>
        </div>
        
        <button 
          className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`} 
          aria-label="Abrir menu" 
          id="mobile-toggle"
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
};
