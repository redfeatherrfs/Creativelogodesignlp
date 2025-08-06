import React, { useEffect } from 'react';
import '../../LandingPage.css'; // Ensure the path is correct
import blogo1 from '../../images/logoslidebanner (1).svg';
import blogo2 from '../../images/logoslidebanner (2).svg';
import blogo3 from '../../images/logoslidebanner (3).svg';
import blogo4 from '../../images/logoslidebanner (4).svg';
import blogo5 from '../../images/logoslidebanner (5).svg';
import blogo6 from '../../images/logoslidebanner (6).svg';
import blogo7 from '../../images/logoslidebanner (7).svg';
import blogo8 from '../../images/logoslidebanner (8).svg';
import blogo9 from '../../images/logoslidebanner (9).svg';
import blogo10 from '../../images/logoslidebanner (10).svg';
import blogo11 from '../../images/logoslidebanner (11).svg';

const LanguageLogos = () => {
  useEffect(() => {
    const logosSlide = document.querySelector('.languagelogos-slide');
    const copy = logosSlide.cloneNode(true);
    document.querySelector('.languagelogos').appendChild(copy);
  }, []);

  return (
    <div className="languagelogos">
      <div className="languagelogos-slide">
        <img src={blogo1} alt="React Logo" />
        <img src={blogo2} alt="NOP Logo" />
        <img src={blogo3} alt="Woo Logo" />
        <img src={blogo4} alt="WordPress Logo" />
        <img src={blogo5} alt="Shopify Logo" />
        <img src={blogo6} alt="React Logo" />
        <img src={blogo7} alt="NOP Logo" />
        <img src={blogo8} alt="Woo Logo" />
        <img src={blogo9} alt="WordPress Logo" />
        <img src={blogo10} alt="Shopify Logo" />
        <img src={blogo11} alt="Shopify Logo" />
    
      </div>
    </div>
  );
};

export default LanguageLogos;
