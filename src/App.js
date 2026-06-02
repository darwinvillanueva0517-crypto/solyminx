import { useEffect, useState } from 'react';
import './App.css';

const logo = process.env.PUBLIC_URL + '/1by1 (2) (5).png';

const bouquets = [
  {
    id: 1,
    name: 'Soft Thumbelina Bouquet',
    number: 'No. 1',
    price: '₱700',
    image: process.env.PUBLIC_URL + '/images/Soft Thumbelina Bouquet (1).jfif',
    mainFlowers: ['1 Stem Stargazer Lily', '1 Pink Gerbera', '1 Pink Carnation'],
    fillers: ['Pink Daisy Chrysanthemum', 'Gypsophila', 'Chamomile'],
  },
  {
    id: 2,
    name: 'Soft Thumbelina Bouquet',
    number: 'No. 2',
    price: '₱800',
    image: process.env.PUBLIC_URL + '/images/Soft Thumbelina bouquet (2).jfif',
    mainFlowers: ['1 Stem Stargazer Lily', '3 Pink China Rose'],
    fillers: ['Green Button Chrysanthemums', 'Pink Daisy Chrysanthemums', 'Snapdragon', 'Eucalyptus'],
  },
  {
    id: 3,
    name: 'Soft Thumbelina Bouquet',
    number: 'No. 3',
    price: '₱1,300',
    image: process.env.PUBLIC_URL + '/images/Soft Thumbelina bouquet (3).jfif',
    mainFlowers: ['1 Stem Double Petal Stargazer Lily', '3 Pink Gerbera', '2 Pink Carnation'],
    fillers: ['Pink Daisy Chrysanthemum', 'Green Button Chrysanthemum', 'Chamomile', 'Gypsophila', 'Snapdragon'],
  },
  {
    id: 4,
    name: 'Soft Thumbelina Bouquet',
    number: 'No. 4',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Soft Thumbelina Bouquet (4).jfif',
    mainFlowers: ['1 Stem Double Petal Stargazer Lily', '3 Pink Rose', '3 Pink Carnation', '2 Pink Gerbera'],
    fillers: ['Green Button Chrysanthemum', 'Pink Daisy Chrysanthemum', 'Snapdragon', 'Chamomile'],
  },
  {
    id: 5,
    name: 'Veto Bouquet',
    number: 'No. 1',
    price: '₱300',
    image: process.env.PUBLIC_URL + '/images/Veto (2.jfif',
    mainFlowers: ['3 pcs Sunflower'],
    fillers: ['Chamomile'],
  },
  {
    id: 6,
    name: 'Veto Bouquet',
    number: 'No. 2',
    price: '₱400',
    image: process.env.PUBLIC_URL + '/images/Veto (1).jfif',
    mainFlowers: ['3 pcs Sunflower'],
    fillers: ['Aster', 'Eucalyptus'],
  },
  {
    id: 7,
    name: 'Veto Bouquet',
    number: 'No. 3',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Veto (3.jfif',
    mainFlowers: ['3 pcs Sunflower'],
    fillers: ['Gypsophila', 'Goldenrod'],
  },
  {
    id: 8,
    name: 'Veto Bouquet',
    number: 'No. 4',
    price: '₱1,000',
    image: process.env.PUBLIC_URL + '/images/Veto (4).jfif',
    mainFlowers: ['8 pcs Sunflower'],
    fillers: ['Aster', 'Golden Rod'],
  },
  {
    id: 9,
    name: 'Munchkin Bouquet',
    number: 'No. 1',
    price: '₱350',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (1).jfif',
    mainFlowers: ['1 Pc Pink China Rose', 'Pompom Chrysanthemums'],
    fillers: ['Gypsophila', 'Chamomile'],
  },
  {
    id: 10,
    name: 'Munchkin Bouquet',
    number: 'No. 2',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Munchkin bouquet (2).jfif',
    mainFlowers: ['5 Pcs China Rose'],
    fillers: ['Aster', 'Alstroemeria'],
  },
  {
    id: 11,
    name: 'Munchkin Bouquet',
    number: 'No. 3',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (3).jfif',
    mainFlowers: ['5 pcs China Rose'],
    fillers: ['Gypsophila'],
  },
  {
    id: 12,
    name: 'Munchkin Bouquet',
    number: 'No. 4',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (7).jfif',
    mainFlowers: ['5 Pcs Blue China Rose'],
    fillers: ['Snapdragon', 'Aster'],
  },
  {
    id: 13,
    name: 'Munchkin Bouquet',
    number: 'No. 5',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (8).jfif',
    mainFlowers: ['5pcs Red China Rose'],
    fillers: ['Chamomile', 'Snapdragon'],
  },
  {
    id: 14,
    name: 'Munchkin Bouquet',
    number: 'No. 6',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (9).jfif',
    mainFlowers: ['3 Pcs Pink China Rose', '2 Pc White China Rose'],
    fillers: ['Eucalyptus', 'Pink Daisy Chrysanthemums'],
  },
  {
    id: 15,
    name: 'Munchkin Bouquet',
    number: 'No. 7',
    price: '₱1,200',
    image: process.env.PUBLIC_URL + '/images/Munchkin bouquet (4).jfif',
    mainFlowers: ['3 Pcs Pink China Rose', '3 Pcs Red China Rose', '3 Pcs Carnation'],
    fillers: ['Chamomile', 'Eucalyptus', 'Gypsophila', 'Snapdragon'],
  },
  {
    id: 16,
    name: 'Munchkin Bouquet',
    number: 'No. 8',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (5).jfif',
    mainFlowers: ['24 pcs Local Rose', '10 Pcs Carnation'],
    fillers: ['Gypsophila'],
  },
  {
    id: 17,
    name: 'Munchkin Bouquet',
    number: 'No. 9',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Munchkin Bouquet (6).jfif',
    mainFlowers: ['6 pcs China Rose'],
    fillers: ['Chamomile', 'Green button Chrysanthemums', 'Eucalyptus', 'Snapdragon'],
  },
  {
    id: 18,
    name: 'Mallows Bouquet',
    number: 'No. 1',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Mallows bouquet (1).jfif',
    mainFlowers: ['10 pcs Gerbera'],
    fillers: ['Aster'],
  },
  {
    id: 19,
    name: 'Mallows Bouquet',
    number: 'No. 2',
    price: '₱599',
    image: process.env.PUBLIC_URL + '/images/Mallows Bouquet (2).jfif',
    mainFlowers: ['10 pcs Gerbera', 'Pompom Chrysanthemums', 'Cluster Carnation'],
    fillers: ['Aster'],
  },
  {
    id: 20,
    name: 'Mallows Bouquet',
    number: 'No. 3',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Mallows Bouquet (3).jfif',
    mainFlowers: ['10 pcs Gerbera', '3 pcs Tulips'],
    fillers: ['Eucalyptus'],
  },
  {
    id: 21,
    name: 'Matcha Bouquet',
    number: 'No. 1',
    price: '₱150 - ₱350',
    image: process.env.PUBLIC_URL + '/images/Macha Bouquet (1).jfif',
    mainFlowers: [
      '10 pcs Bills (₱150) with 1 fresh sunflower',
      '15 pcs Bills (₱200) with 1 fresh sunflower',
      '20 pcs Bills (₱250) with 1 fresh sunflower',
      '25 pcs Bills (₱300) with 1 fresh sunflower',
      '30 pcs Bills (₱350) with 1 fresh sunflower'
    ],
    fillers: ['Matching Matcha Wrap', 'Greenery'],
  },
  {
    id: 22,
    name: 'Mochi Bouquet',
    number: 'No. 1',
    price: '₱250',
    image: process.env.PUBLIC_URL + '/images/Mochi Bouquet (1).jfif',
    mainFlowers: ['2 Pcs Carnation'],
    fillers: ['Pink Daisy Chrysanthemum', 'Aster'],
  },
  {
    id: 23,
    name: 'Mochi Bouquet',
    number: 'No. 2',
    price: '₱199',
    image: process.env.PUBLIC_URL + '/images/Mochi Bouquet (2).jfif',
    mainFlowers: ['2 Pcs Carnation'],
    fillers: ['Pink Daisy Chrysanthemum', 'Chamomile'],
  },
  {
    id: 24,
    name: 'Mochi Bouquet',
    number: 'No. 3',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Mochi Bouquet (3).jfif',
    mainFlowers: ['10 Pcs Carnation'],
    fillers: ['Snapdragon', 'Chamomile'],
  },
  {
    id: 25,
    name: 'Mochi Bouquet',
    number: 'No. 4',
    price: '₱699',
    image: process.env.PUBLIC_URL + '/images/Mochi Bouquet (4).jfif',
    mainFlowers: ['10 Pcs Carnation', 'Pompom Chrysanthemum'],
    fillers: ['Alstroemeria'],
  },
  {
    id: 26,
    name: 'Mochi Bouquet',
    number: 'No. 5',
    price: '₱799',
    image: process.env.PUBLIC_URL + '/images/Mochi Bouquet (5).jfif',
    mainFlowers: ['10 Pcs Carnation', '1 Tulip'],
    fillers: ['Aster'],
  },
  {
    id: 27,
    name: 'Mochi Bouquet',
    number: 'No. 6',
    price: '₱999',
    image: process.env.PUBLIC_URL + '/images/Mochi bouquet (6).jfif',
    mainFlowers: ['carnation', 'pompom chrysanthemums'],
    fillers: ['chamomile'],
  },
  {
    id: 28,
    name: 'Nala Bouquet',
    number: 'No. 1',
    price: '₱999',
    image: process.env.PUBLIC_URL + '/images/Nala bouquet.jfif',
    mainFlowers: ['Lisianthus', 'pompom chrysanthemums'],
    fillers: ['chamomile'],
  },
  {
    id: 29,
    name: 'Nala Bouquet',
    number: 'No. 2',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Nala Bouquet (2).jfif',
    mainFlowers: ['7 Stems Lisianthus'],
    fillers: ['Chrysanthemums', 'Misty'],
  },
  {
    id: 30,
    name: 'Nami Bouquet',
    number: 'No. 1',
    price: '₱1,100',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (1).jfif',
    mainFlowers: ['1 Stem Stargazer lily'],
    fillers: ['Purple Daisy Chrysanthemums', 'Green button Chrysanthemums', 'Chamomile'],
  },
  {
    id: 31,
    name: 'Nami Bouquet',
    number: 'No. 2',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (2).jfif',
    mainFlowers: ['1 Stem Double Petal Stargazer lily', '3 Pcs Gerbera', 'Cluster Carnation', 'Pompom Chrysanthemums'],
    fillers: ['aster'],
  },
  {
    id: 32,
    name: 'Nami Bouquet',
    number: 'No. 3',
    price: '₱700',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (3).jfif',
    mainFlowers: ['2 buds Double petal stargazer lily'],
    fillers: ['Pompom Chrysanthemum'],
  },
  {
    id: 33,
    name: 'Nami Bouquet',
    number: 'No. 4',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (4).jfif',
    mainFlowers: ['2 buds Single petal stargazer lily'],
    fillers: ['Pink Daisy Chrysanthemum'],
  },
  {
    id: 34,
    name: 'Nami Bouquet',
    number: 'No. 5',
    price: '₱700',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (5).jfif',
    mainFlowers: ['1 Stem Stargazer lily'],
    fillers: ['Purple Daisy Chrysanthemums'],
  },
  {
    id: 35,
    name: 'Nami Bouquet',
    number: 'No. 6',
    price: '₱400',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (6).jfif',
    mainFlowers: ['1 bud Stargazer lily'],
    fillers: ['Purple Daisy Chrysanthemums'],
  },
  {
    id: 36,
    name: 'Nami Bouquet',
    number: 'No. 7',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Nami Bouquet (7).jfif',
    mainFlowers: ['1 bud Double petal Stargazer lily'],
    fillers: ['Purple Daisy Chrysanthemums', 'Aster'],
  },
  {
    id: 37,
    name: 'Spring Thumbelina Bouquet',
    number: 'No. 1',
    price: '₱1,200',
    image: process.env.PUBLIC_URL + '/images/Spring Thumbelina bouquet (1).jfif',
    mainFlowers: ['5 Pcs Sunflower', '5 Pcs Pink Gerbera', '1 Stem Stargazer Lily'],
    fillers: ['Yellow Button Chrysanthemums', 'Yellow Malaysian Chrysanthemums', 'Chamomile', 'Alstroemeria'],
  },
  {
    id: 38,
    name: 'Nami Bouquet',
    number: 'No. 8',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Nami bouquet (8).jfif',
    mainFlowers: ['Double petal lily'],
    fillers: ['Chrysanthemums', 'Aster'],
  },
  {
    id: 39,
    name: 'Nami Bouquet',
    number: 'No. 9',
    price: '₱500',
    image: process.env.PUBLIC_URL + '/images/Nami bouquet (9).jfif',
    mainFlowers: ['1 bud stargazer lily', 'Lisianthus'],
    fillers: ['Gypsophila'],
  },
  {
    id: 40,
    name: 'Mochi Bouquet',
    number: 'No. 7',
    price: '₱1,500',
    image: process.env.PUBLIC_URL + '/images/Mochi bouquet (7).jfif',
    mainFlowers: ['Lisianthus', 'Carnation'],
    fillers: ['Statice', 'Gypsophila', 'Cluster Carnation'],
  },
  {
    id: 41,
    name: 'Mochi Bouquet',
    number: 'No. 8',
    price: '₱1,000',
    image: process.env.PUBLIC_URL + '/images/Mochi bouquet (8).jfif',
    mainFlowers: ['Carnation blue', 'Sunlight blue'],
    fillers: ['Chamomile'],
  },
  {
    id: 42,
    name: 'Solace Bouquet',
    number: 'No. 1',
    price: '₱1,000',
    image: process.env.PUBLIC_URL + '/images/Solace  Bouquet (1).jfif',
    mainFlowers: ['Tulip'],
    fillers: ['Gypsophila', 'Aster'],
  },
  {
    id: 43,
    name: 'Solace Bouquet',
    number: 'No. 2',
    price: '₱600',
    image: process.env.PUBLIC_URL + '/images/Solace  Bouquet (2).jfif',
    mainFlowers: ['Tulip'],
    fillers: [],
  },
  {
    id: 44,
    name: 'Solace Bouquet',
    number: 'No. 3',
    price: '₱1,000',
    image: process.env.PUBLIC_URL + '/images/Solace  Bouquet (3).jfif',
    mainFlowers: ['Tulip'],
    fillers: ['Gypsophila'],
  },
  {
    id: 45,
    name: 'Solace Bouquet',
    number: 'No. 4',
    price: '₱1,800',
    image: process.env.PUBLIC_URL + '/images/Solace  Bouquet (4).jfif',
    mainFlowers: ['Tulip'],
    fillers: ['Gypsophila'],
  },
  {
    id: 46,
    name: 'Solace Bouquet',
    number: 'No. 5',
    price: '₱750',
    image: process.env.PUBLIC_URL + '/images/Solace  Bouquet (5).jfif',
    mainFlowers: ['Tulip'],
    fillers: ['Gypsophila', 'Statice'],
  },
];

const features = [
  { icon: '🌸', title: 'Fresh Blooms Daily', desc: 'Every bouquet is assembled with freshly sourced flowers to ensure lasting beauty and fragrance.' },
  { icon: '🎀', title: 'Handcrafted with Love', desc: 'Each arrangement is carefully hand-tied and wrapped by our passionate florists.' },
  { icon: '✨', title: 'Premium Quality', desc: 'We source only the finest stems — from Stargazer Lilies to imported Gypsophila and more.' },
  { icon: '🚚', title: 'Reliable Delivery', desc: 'We offer reliable delivery services to ensure your flowers arrive fresh and in perfect condition.' },
];

const petalData = [
  { left: '5%', delay: '0s', duration: '12s', char: '🌸' },
  { left: '15%', delay: '2s', duration: '15s', char: '🌺' },
  { left: '30%', delay: '5s', duration: '10s', char: '🌷' },
  { left: '50%', delay: '1s', duration: '14s', char: '🌸' },
  { left: '65%', delay: '7s', duration: '11s', char: '🌼' },
  { left: '80%', delay: '3s', duration: '16s', char: '🌹' },
  { left: '90%', delay: '9s', duration: '13s', char: '🌸' },
];

function useScrollReveal(dependencies = []) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [dependencies]);
}

function App() {
  const [sortOrder, setSortOrder] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBouquet, setSelectedBouquet] = useState(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.custom-select-container')) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const slideshowImages = [
    process.env.PUBLIC_URL + '/images/Nami Bouquet (2).jfif',      // Nami 2 (UNANG LALABAS)
    process.env.PUBLIC_URL + '/images/Munchkin Bouquet (5).jfif', // Munchkin 8
    process.env.PUBLIC_URL + '/images/Munchkin Bouquet (6).jfif', // Munchkin 9
    process.env.PUBLIC_URL + '/images/Soft Thumbelina Bouquet (4).jfif', // Soft 4
    process.env.PUBLIC_URL + '/images/Munchkin bouquet (4).jfif', // Munchkin 7
    process.env.PUBLIC_URL + '/images/Soft Thumbelina bouquet (3).jfif', // Soft 3
    process.env.PUBLIC_URL + '/images/Veto (4).jfif',             // Veto 4
    process.env.PUBLIC_URL + '/images/Spring Thumbelina bouquet (1).jfif' // Spring 1
  ];

  useEffect(() => {
    if (!videoLoaded) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % slideshowImages.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [videoLoaded, slideshowImages.length]);

  useScrollReveal([sortOrder, searchQuery]);

  const filteredBouquets = bouquets.filter(b => {
    const q = searchQuery.toLowerCase();
    return b.name.toLowerCase().includes(q) ||
      b.price.toLowerCase().includes(q) ||
      b.mainFlowers.some(f => f.toLowerCase().includes(q)) ||
      b.fillers.some(f => f.toLowerCase().includes(q));
  });

  const sortedBouquets = [...filteredBouquets].sort((a, b) => {
    if (sortOrder === 'default') return 0;
    const priceA = Number(a.price.split('-')[0].replace(/[^0-9.-]+/g, ""));
    const priceB = Number(b.price.split('-')[0].replace(/[^0-9.-]+/g, ""));
    return sortOrder === 'lowToHigh' ? priceA - priceB : priceB - priceA;
  });

  return (
    <div className="brochure">
      {/* Floating petal background */}
      <div className="petal-decoration" aria-hidden="true">
        {petalData.map((p, i) => (
          <span
            key={i}
            className="floating-petal"
            style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
          >
            {p.char}
          </span>
        ))}
      </div>

      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        {/* Slideshow while video is loading */}
        {!videoLoaded && (
          <div className="hero-slideshow">
            {slideshowImages.map((img, idx) => (
              <div
                key={idx}
                className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url("${img}")` }}
              />
            ))}
          </div>
        )}

        <video
          className={`hero-video-bg ${videoLoaded ? 'loaded' : ''}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoLoaded(true)}
          style={{ transition: 'opacity 1s ease' }}
          onTimeUpdate={(e) => {
            const video = e.target;
            if (video.duration) {
              if (video.currentTime >= video.duration - 0.8) {
                video.style.opacity = '0.3';
              } else if (video.currentTime < 0.8) {
                video.style.opacity = '1';
              }
            }
          }}
        >
          <source src={process.env.PUBLIC_URL + '/images/vid2.MOV'} type="video/quicktime" />
          <source src={process.env.PUBLIC_URL + '/images/vid2.MOV'} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <img src={logo} alt="Flower Shop Logo" className="hero-logo" />
          <span className="hero-tagline">~ Blooming with love ~</span>
          <h1 className="hero-title">
            <span>Solyminx</span><br />Flower Shop
          </h1>
          <p className="hero-subtitle">
            Elegantly handcrafted bouquets made from the finest blooms,<br />
            wrapped in warmth and delivered with joy.
          </p>

          <div className="hero-divider" aria-hidden="true">
            <div className="hero-divider-line" />
            <span className="hero-divider-icon">🌸</span>
            <div className="hero-divider-line" />
          </div>

          {/* Scroll Hint */}
          <div className="hero-scroll-hint" aria-hidden="true">
            <span className="scroll-label">Scroll</span>
            <div className="scroll-arrow-wrap">
              <div className="scroll-arrow" />
              <div className="scroll-arrow scroll-arrow-2" />
            </div>
          </div>

        </div>
      </section>

      {/* ===== INTRO STRIP ===== */}
      <div className="intro-strip">
        <p>
          "Nature spends months perfecting a single bloom — we take those fleeting moments of beauty and wrap them into memories that last a lifetime."
        </p>
      </div>

      {/* ===== PRODUCTS ===== */}
      <section className="products-section" id="collection">
        <div className="section-header reveal">
          <span className="section-label">Our Collection</span>
          <h2 className="section-title">Beautiful <em>Bouquets</em></h2>
          <p className="section-desc">
            Lovingly crafted arrangements, each with a unique personality and price to match every occasion.
          </p>
          <div className="section-underline" aria-hidden="true">
            <span>🌷</span>
          </div>
        </div>

        <div className="controls-container reveal">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search bouquets or flowers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sort-wrapper">
            <label>Sort by Price:</label>
            <div className="custom-select-container">
              <button
                className={`custom-select-trigger ${isDropdownOpen ? 'active' : ''}`}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
              >
                <span>
                  {sortOrder === 'default' && 'Featured'}
                  {sortOrder === 'lowToHigh' && 'Low to High'}
                  {sortOrder === 'highToLow' && 'High to Low'}
                </span>
                <span className="select-arrow-icon">▼</span>
              </button>
              {isDropdownOpen && (
                <ul className="custom-select-options" role="listbox">
                  <li
                    className={`custom-select-option ${sortOrder === 'default' ? 'selected' : ''}`}
                    role="option"
                    aria-selected={sortOrder === 'default'}
                    onClick={() => {
                      setSortOrder('default');
                      setIsDropdownOpen(false);
                    }}
                  >
                    Featured
                  </li>
                  <li
                    className={`custom-select-option ${sortOrder === 'lowToHigh' ? 'selected' : ''}`}
                    role="option"
                    aria-selected={sortOrder === 'lowToHigh'}
                    onClick={() => {
                      setSortOrder('lowToHigh');
                      setIsDropdownOpen(false);
                    }}
                  >
                    Low to High
                  </li>
                  <li
                    className={`custom-select-option ${sortOrder === 'highToLow' ? 'selected' : ''}`}
                    role="option"
                    aria-selected={sortOrder === 'highToLow'}
                    onClick={() => {
                      setSortOrder('highToLow');
                      setIsDropdownOpen(false);
                    }}
                  >
                    High to Low
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="products-grid">
          {sortedBouquets.map((bouquet, index) => (
            <div
              key={bouquet.id}
              className="product-card"
            >
              <div
                className="product-card-image-wrap"
                onClick={() => setSelectedBouquet(bouquet)}
                style={{ cursor: 'pointer' }}
              >
                <img
                  src={bouquet.image}
                  alt={`${bouquet.name} ${bouquet.number} — ${bouquet.price}`}
                  loading={index < 6 ? 'eager' : 'lazy'}
                />
                <div className="product-badge">{bouquet.price}</div>
              </div>

              <div className="product-card-body">
                <h3 className="product-name">{bouquet.name}</h3>
                <span className="product-number">{bouquet.number}</span>

                <div className="product-divider" />

                <div className="flower-section">
                  <div className="flower-label">Main Flowers</div>
                  <div className="flower-tags">
                    {bouquet.mainFlowers.map((f, i) => (
                      <span key={i} className="flower-tag">{f}</span>
                    ))}
                  </div>
                </div>

                <div className="flower-section">
                  <div className="flower-label" style={{ color: 'var(--rose)', '--dot-color': 'var(--rose)' }}>Fillers</div>
                  <div className="flower-tags">
                    {bouquet.fillers.map((f, i) => (
                      <span key={i} className="flower-tag filler-tag">{f}</span>
                    ))}
                  </div>
                </div>

                <div className="price-pillar">{bouquet.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* ===== FEATURES ===== */}
      <section className="features-section" id="why-us">
        <div className="features-inner">
          <div className="section-header reveal">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Flowers crafted with <em>passion</em></h2>
            <div className="section-underline" aria-hidden="true">
              <span>🌿</span>
            </div>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`feature-card reveal reveal-delay-${i + 1}`}>
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== CONTACT / FOOTER ===== */}
      <footer className="contact-section" id="contact">
        <div className="footer-layout">
          {/* Column 1: Brand & Socials */}
          <div className="footer-col brand-col">
            <img src={process.env.PUBLIC_URL + '/1by1 (2).png'} alt="Flower Shop Logo" className="footer-logo" />
            <h3 className="footer-brand-title">Solyminx Flower Shop</h3>
            <p className="footer-brand-desc">
              Elegantly handcrafted bouquets made from the finest blooms, wrapped in warmth and delivered with joy.
            </p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/profile.php?id=61563663364615" target="_blank" rel="noreferrer" title="Facebook">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </a>
              <a href="https://www.tiktok.com/@solyminx" target="_blank" rel="noreferrer" title="TikTok">
                <svg viewBox="0 0 448 512" width="20" height="20" fill="currentColor">
                  <path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31v89.89a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17h0A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col links-col">
            <h4 className="footer-heading">Explore</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#collection">Our Collection</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-col contact-col">
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="icon">📍</span> Silang, Cavite
              </li>
              <li>
                <span className="icon">🕐</span> Mon – Sun, 9:00 AM – 7:00 PM
              </li>
              <li>
                <span className="icon">💌</span> Available on request
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-flower">🌸</span>
          <p>© 2026 Solyminx Flower Shop · Crafted with elegance</p>
          <span className="footer-flower">🌸</span>
        </div>
      </footer>

      {/* ===== IMAGE MODAL ===== */}
      {/* ===== PRODUCT MODAL ===== */}
      {selectedBouquet && (
        <div className="image-modal-overlay" onClick={() => setSelectedBouquet(null)}>
          <div className="image-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="image-modal-close" onClick={() => setSelectedBouquet(null)}>✕</button>
            <div className="image-modal-content">
              <div className="image-modal-image-wrap">
                <img src={selectedBouquet.image} alt={selectedBouquet.name} />
              </div>
              <div className="image-modal-details">
                <h2 className="modal-product-name">{selectedBouquet.name}</h2>
                <span className="modal-product-number">{selectedBouquet.number}</span>
                <div className="modal-price-pill">{selectedBouquet.price}</div>

                <div className="modal-divider" />

                <div className="modal-section">
                  <div className="modal-section-label">Main Flowers</div>
                  <div className="modal-tags">
                    {selectedBouquet.mainFlowers.map((f, i) => (
                      <span key={i} className="modal-tag">{f}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-section">
                  <div className="modal-section-label filler-label">Fillers</div>
                  <div className="modal-tags">
                    {selectedBouquet.fillers.map((f, i) => (
                      <span key={i} className="modal-tag filler-tag">{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
