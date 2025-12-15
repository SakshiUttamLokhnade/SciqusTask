import { useState, useEffect } from 'react';
import './App.css';

function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    // Close sidebar only on small screens (mobile/tablet)
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="app">
      <Header toggleSidebar={toggleSidebar} />
      <Sidebar isOpen={sidebarOpen} activePage={activePage} onNavigate={handleNavigate} />
      <Main activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}

function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <button className="hamburger" onClick={toggleSidebar} aria-label="Toggle menu">
        <span className="hamburger-line" />
        <span className="hamburger-line" />
        <span className="hamburger-line" />
      </button>
      <h1>Welcome to Sciqus Frontend Task</h1>
    </header>
  );
}

function Sidebar({ isOpen, activePage, onNavigate }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <ul>
        <li
          className={activePage === 'home' ? 'active' : ''}
          onClick={() => onNavigate('home')}
        >
          Home
        </li>
        <li
          className={activePage === 'about' ? 'active' : ''}
          onClick={() => onNavigate('about')}
        >
          About
        </li>
        <li
          className={activePage === 'services' ? 'active' : ''}
          onClick={() => onNavigate('services')}
        >
          Services
        </li>
        <li
          className={activePage === 'contact' ? 'active' : ''}
          onClick={() => onNavigate('contact')}
        >
          Contact
        </li>
      </ul>
    </aside>
  );
}

function Main({ activePage, onNavigate }) {
  if (activePage === 'about') {
    return (
      <main className="main">
        <div className="container container1">
          <h2>About Us</h2>
          <p>
            We design responsive, user‑friendly experiences for the modern web and mobile. Our focus
            is on clean layouts, smooth interactions, and accessible interfaces that feel great on
            any device.
          </p>
        </div>
      </main>
    );
  }

  if (activePage === 'services') {
    return (
      <main className="main">
        <div className="container container1">
          <button className="back-button" onClick={() => onNavigate('home')}>
            ← Back
          </button>
          <h2>Our Services</h2>
          <p>
            From landing pages to full‑scale applications, we craft UI/UX, frontend engineering, and
            mobile‑first experiences that feel fast, polished, and consistent across devices.
          </p>
        </div>
      </main>
    );
  }

  if (activePage === 'contact') {
    return (
      <main className="main">
        <div className="container container1">
          <button className="back-button" onClick={() => onNavigate('home')}>
            ← Back
          </button>
          <h2>Contact</h2>
          <p>
            Have a project in mind? Reach out with a short brief, and we&apos;ll come back with
            ideas, timelines, and a simple roadmap to get your interface live.
          </p>
        </div>
      </main>
    );
  }

  // default: home
  return (
    <main className="main">
      <Container1 />
      <Container2 />
      <Container3 />
      <Container4 />
      <Container5 onNavigate={onNavigate} />
      <Container6 />
    </main>
  );
}

function Container1() {
  const images = [
    'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
    'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg',
    'https://images.pexels.com/photos/196646/pexels-photo-196646.jpeg',
    'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg',
  ];
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % images.length);
  const prev = () => setCurrent((current - 1 + images.length) % images.length);

  return (
    <div className="container container1">
      <h2>Image Carousel</h2>
      <div className="carousel">
        <button onClick={prev}>‹</button>
        <img src={images[current]} alt={`Carousel ${current + 1}`} />
        <button onClick={next}>›</button>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="container container2">
      <h2>Text Block</h2>
      <p>
        Design once, ship everywhere. This responsive layout adapts seamlessly from large desktop
        screens to small mobile devices, keeping your content clear, fast, and easy to explore.
        Smart spacing, fluid typography, and touch‑friendly interactions make the experience feel
        modern and premium on any screen size.
      </p>
    </div>
  );
}

function Container3() {
  const slides = [
    {
      title: 'Mobile‑first layout',
      description:
        'See how the layout automatically stacks and scales for smaller screens without losing clarity.',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    },
    {
      title: 'Smooth interactions',
      description:
        'Buttons, sliders, and cards respond with subtle motion and depth, guiding users through the page.',
      image: 'https://images.pexels.com/photos/1181313/pexels-photo-1181313.jpeg',
    },
    {
      title: 'Clean typography',
      description:
        'Readable fonts, balanced spacing, and contrast make the interface feel modern and professional.',
      image: 'https://images.pexels.com/photos/196659/pexels-photo-196659.jpeg',
    },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // auto-advance slider every 4 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(id);
  }, [slides.length]);

  const activeSlide = slides[current];

  return (
    <div className="container container3">
      <h2>Interactive Slider</h2>
      <div className="slider-layout">
        <div className="carousel">
          <button onClick={prev}>‹</button>
          <img src={activeSlide.image} alt={activeSlide.title} />
          <button onClick={next}>›</button>
        </div>
        <div className="slider-text">
          <h3>{activeSlide.title}</h3>
          <p>{activeSlide.description}</p>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="container container4">
      <h2>Static Content</h2>
      <p>
        A strong visual paired with clear messaging keeps users focused on what matters. This static
        section is perfect for a hero graphic, feature highlight, or a quick overview of your
        product benefits, and it scales gracefully on any screen size.
      </p>
      <img src="/vite.svg" alt="Static Image" />
    </div>
  );
}

function Container5({ onNavigate }) {
  return (
    <div className="container container5">
      <h2>Buttons</h2>
      <button onClick={() => onNavigate('services')}>View Services</button>
      <button onClick={() => onNavigate('contact')}>Contact Us</button>
    </div>
  );
}

function Container6() {
  const highlights = [
    {
      label: '01',
      title: 'Live preview across breakpoints',
      description:
        'Toggle through breakpoints and see how the layout responds on desktop, tablet, and mobile in real time.',
      badge: 'Responsive',
    },
    {
      label: '02',
      title: 'Micro‑interactions',
      description:
        'Hover, tap, and swipe interactions add feedback without overwhelming the user, keeping the UI feeling smooth.',
      badge: 'Motion',
    },
    {
      label: '03',
      title: 'Production‑ready structure',
      description:
        'Clean components, clear naming, and predictable state make this layout easy to extend into a full product.',
      badge: 'Engineering',
    },
  ];

  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % highlights.length);
  const prev = () => setCurrent((current - 1 + highlights.length) % highlights.length);

  const active = highlights[current];

  return (
    <div className="container container6">
      <h2>Experience Preview</h2>
      <div className="experience-layout">
        <div className="experience-card">
          <div className="experience-label">{active.label}</div>
          <div className="experience-header">
            <span className="experience-badge">{active.badge}</span>
            <h3>{active.title}</h3>
          </div>
          <p>{active.description}</p>
          <div className="experience-controls">
            <button onClick={prev}>Previous</button>
            <div className="dot-nav">
              {highlights.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === current ? 'active' : ''}`}
                  onClick={() => setCurrent(index)}
                />
              ))}
            </div>
            <button onClick={next}>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;


