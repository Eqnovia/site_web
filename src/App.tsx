import { useEffect, useState } from 'react';
import { ContactForm } from './components/ContactForm';
import { CtaBar } from './components/CtaBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MotionProvider } from './components/motion';
import { WhatsAppButton } from './components/WhatsAppButton';
import { contactSettings } from './data/contact';
import { NavigationProvider, useNavigation } from './hooks/useNavigation';
import { LocaleContext, locales, useText, type Lang } from './locales';
import { Electrical } from './pages/Electrical';
import { Home } from './pages/Home';
import { Maintenance } from './pages/Maintenance';
import { Projects } from './pages/Projects';
import { Solutions } from './pages/Solutions';
import { Utility } from './pages/Utility';

const pages = {
  accueil: Home,
  solutions: Solutions,
  utility: Utility,
  electricite: Electrical,
  exploitation: Maintenance,
  realisations: Projects,
};

export function App() {
  const [lang, setLang] = useState<Lang>(document.documentElement.lang === 'en' ? 'en' : 'fr');
  const text = locales[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LocaleContext.Provider value={text}>
      <MotionProvider>
        <NavigationProvider>
          <Site lang={lang} onLang={setLang} />
        </NavigationProvider>
      </MotionProvider>
    </LocaleContext.Provider>
  );
}

function Site({ lang, onLang }: { lang: Lang; onLang: (lang: Lang) => void }) {
  const text = useText();
  const { view } = useNavigation();
  const Page = pages[view];

  // Titre et description propres à chaque page.
  useEffect(() => {
    const home = view === 'accueil';
    document.title = home ? text.meta.title : `${text.nav[view]} · Eqnovia`;
    const description = home ? text.meta.description : text[view].lead;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [view, text]);

  return (
    <>
      <Header lang={lang} onLang={onLang} />
      <main key={`${lang}-${view}`}>
        <Page />
      </main>
      <ContactForm key={`form-${lang}`} />
      <Footer />
      <CtaBar />
      <WhatsAppButton />
      {contactSettings.demo && <p className="demo-tag">{text.demoTag}</p>}
    </>
  );
}
