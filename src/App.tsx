import { useCallback, useState } from 'react';
import ContactModal from './components/ContactModal';
import type { Topic } from './data';
import About from './sections/About';
import Capabilities from './sections/Capabilities';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import Projects from './sections/Projects';

export default function App() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const contact = useCallback(() => setTopic('Custom 3D Web + AI Build'), []);
  const close = useCallback(() => setTopic(null), []);
  return (
    <>
      <main style={{ overflowX: 'clip' }}>
        <Hero onContact={contact} />
        <Marquee />
        <About onContact={contact} />
        <Capabilities />
        <Projects onPreview={setTopic} />
        <Footer onContact={contact} onTopic={setTopic} />
      </main>
      <ContactModal topic={topic} onClose={close} />
    </>
  );
}
