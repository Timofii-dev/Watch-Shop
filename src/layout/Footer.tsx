import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-neutral-200 bg-white text-neutral-600 py-16 px-6 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand details Column */}
        <div className="md:col-span-2">
          <Link
            to="/"
            className="text-2xl font-bold tracking-[0.25em] font-display text-neutral-900"
          >
            KRONOS
          </Link>
          <p className="mt-4 text-xs max-w-sm leading-relaxed tracking-wider">
            {t.brand.story1}
          </p>
          <div className="mt-6 text-[10px] uppercase tracking-widest text-neutral-500">
            {t.footer.disclaimer}
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="text-neutral-850 text-xs uppercase tracking-widest font-semibold mb-4">
            Всі бренди
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/catalog" className="hover:text-gold-600 transition-colors">
                KRONOS
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="hover:text-gold-600 transition-colors">
                OCEANIA
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="hover:text-gold-600 transition-colors">
                STARLIGHT
              </Link>
            </li>
          </ul>
        </div>

        {/* Client Support Column */}
        <div>
          <h4 className="text-neutral-850 text-xs uppercase tracking-widest font-semibold mb-4">
            {t.footer.support}
          </h4>
          <ul className="space-y-2 text-xs leading-relaxed">
            <li>
              <span className="text-neutral-450">{t.footer.geneva}</span> +41 00 000 0000
            </li>
            <li>
              <span className="text-neutral-450">{t.footer.kyiv}</span> +380 00 000 0000
            </li>
            <li>
              <a href="mailto:advisor@kronos-watch.com" className="hover:text-gold-600 transition-colors underline decoration-neutral-200">
                example@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>


    </footer>
  );
};
