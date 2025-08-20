import PillNav from '../components/PillNav';
import TextType from '../components/TextType';

export default function Hero() {
  return (
    <article className='flex flex-col items-center justify-center h-screen'>
      <PillNav
        items={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Services', href: '/services' },
          { label: 'Contact', href: '/contact' },
        ]}
        activeHref="/"
        className="custom-nav"
        ease="power2.easeOut"
        baseColor="#ffffff"
        pillColor="#000000"
        hoveredPillTextColor="#000000"
        pillTextColor="#ffffff"
        initialLoadAnimation
      />
      <h1 className="text-8xl text-center text-gray-800 dark:text-gray-200 mb-10">
        Olá, me chamo Victor Matheus
      </h1>
      <TextType
        text={[
          'Engenheiro de Software',
          'Desenvolvedor Front-end',
          'Desenvolvedor Full Stack',
          'Desenvolvedor Mobile',
        ]}
        typingSpeed={75}
        pauseDuration={1500}
        showCursor={true}
        cursorCharacter="|"
        className="text-5xl text-center text-gray-800 dark:text-gray-200"
      />
    </article>
  );
}
