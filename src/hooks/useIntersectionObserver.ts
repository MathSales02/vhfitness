import { useEffect } from 'react';

export const useIntersectionObserver = (
  classNameToWatch: string = '.reveal-on-scroll',
  classNameToAdd: string = 'revealed',
  options: IntersectionObserverInit = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  }
) => {
  useEffect(() => {
    const elements = document.querySelectorAll(classNameToWatch);
    
    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(classNameToAdd);
          // Deixa de observar o elemento uma vez que foi revelado para otimizar performance
          observerInstance.unobserve(entry.target);
        }
      });
    }, options);

    elements.forEach((element) => {
      observer.observe(element);
    });

    // Cleanup ao desmontar o componente
    return () => {
      elements.forEach((element) => {
        observer.unobserve(element);
      });
    };
  }, [classNameToWatch, classNameToAdd]);
};
