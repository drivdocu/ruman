import React, { useState, useEffect } from 'react';
import './App.css';

// Components
const SocialSidebar = () => (
  <div className="social-sidebar">
    <div className="social-icon">📧</div>
    <div className="social-icon">📱</div>
    <div className="social-icon">📋</div>
    <div className="social-icon">🎂</div>
    <div className="social-icon">⚡</div>
    <div className="social-icon">🎁</div>
  </div>
);

const Header = ({ activeDropdown, setActiveDropdown }) => {
  const productCategories = [
    { name: 'CAKES', items: ['Birthday Cakes', 'Anniversary Cakes', 'Theme Cakes'] },
    { name: 'TEA TIMES', items: ['Evening Snacks', 'Tea Cakes', 'Biscuits'] },
    { name: 'SNACKS', items: ['Samosas', 'Sandwiches', 'Wraps'] },
    { name: 'COOKIES', items: ['Chocolate Chip', 'Butter Cookies', 'Oatmeal'] },
    { name: 'BREAKFAST', items: ['Croissants', 'Muffins', 'Danish'] },
    { name: 'DESSERT', items: ['Pastries', 'Tarts', 'Puddings'] },
    { name: 'CUSTOMIZED CAKES', items: ['Wedding Cakes', 'Corporate Orders', 'Special Events'] },
    { name: 'GIFT HAMPER', items: ['Festival Hampers', 'Corporate Gifts', 'Personal Gifts'] }
  ];

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-circle">
            <span className="logo-text">Jeden</span>
            <span className="logo-subtitle">The Cake expert</span>
          </div>
        </div>

        <nav className="nav-menu">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About us</a>
          <div 
            className="nav-link-dropdown"
            onMouseEnter={() => setActiveDropdown('products')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="nav-link">Products ▼</span>
            {activeDropdown === 'products' && (
              <div className="dropdown-menu">
                <div className="dropdown-grid">
                  {productCategories.map((category, index) => (
                    <div key={index} className="dropdown-column">
                      <h3 className="dropdown-category">{category.name}</h3>
                      <div className="dropdown-items">
                        {category.items.map((item, itemIndex) => (
                          <a key={itemIndex} href={`#${item.toLowerCase().replace(' ', '-')}`} className="dropdown-item">
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a href="#shop-locator" className="nav-link">Shop Locator</a>
          <a href="#contact" className="nav-link">Contact us</a>
        </nav>

        <button className="order-now-btn">Order Now</button>
      </div>
    </header>
  );
};

const HeroSection = () => (
  <section className="hero-section">
    <div className="hero-content">
      <div className="hero-text">
        <h1 className="hero-title">
          <span className="hero-subtitle">Indulge Your Senses:</span>
          <br />
          Taste the Sweet Symphony <br />
          of Our Exquisite Cakes!
        </h1>
      </div>
    </div>
    <div className="hero-image-container">
      <img 
        src="https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec" 
        alt="Elegant Pink Drip Cake with Macarons" 
        className="hero-cake-image"
      />
    </div>
  </section>
);

const CategorySection = () => {
  const categories = [
    {
      name: 'Cakes',
      image: 'https://images.unsplash.com/photo-1569289522127-c0452f372d46',
      description: 'Delicious custom cakes for every occasion'
    },
    {
      name: 'Cookies',
      image: 'https://images.unsplash.com/photo-1557089706-68d02dbda277',
      description: 'Fresh baked cookies made daily'
    },
    {
      name: 'Snacks',
      image: 'https://images.unsplash.com/photo-1612078960206-1709f1f0c969',
      description: 'Perfect treats for any time of day'
    }
  ];

  return (
    <section className="category-section">
      <div className="wave-border-top"></div>
      <div className="section-content">
        <h2 className="section-title">Experience the Jeden Cake Shop Difference</h2>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-image-container">
                <img src={category.image} alt={category.name} className="category-image" />
              </div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
            </div>
          ))}
        </div>

        <div className="category-info">
          <div className="info-text">
            <p>
              At Jeden, where exceptional taste and unparalleled service merge to create a cake-lover's paradise. With 
              16 branches conveniently spread all over Mumbai, Thane & Palghar we are dedicated to bringing 
              the joy of heavenly cakes and pastries to every corner of the city.
            </p>
            <p>
              In addition to our physical branches and swift delivery service, we are thrilled to introduce our online shop, 
              making it easier than ever to satisfy your cake cravings. Browse through our mouthwatering selection, place 
              your order with a few simple clicks, and let us take care of the rest. Our user-friendly platform provides a 
              seamless and secure shopping experience, ensuring that you can enjoy our delectable treats from the 
              comfort of your own home.
            </p>
          </div>
        </div>
      </div>
      <div className="wave-border-bottom"></div>
    </section>
  );
};

const AboutSection = () => (
  <section className="about-section">
    <div className="about-content">
      <h2 className="about-title">Experience the Blissful World of Our Cake Shop!</h2>
      
      <div className="about-layout">
        <div className="about-text">
          <p>
            Welcome to our Jeden – cake shop, where sugary dreams come true! Prepare to immerse 
            yourself in a world of decadent flavors and exquisite creations. From moist and fluffy cakes 
            to delectable pastries, we are dedicated to crafting confections and masterpieces that will 
            captivate your taste buds and leave you craving for more. Explore our irresistible assortment 
            of handcrafted cakes, each lovingly made with the finest ingredients and artistic precision. 
            Whether you're celebrating a special occasion or simply treating yourself, our cake shop is 
            your ultimate destination for indulgence. Step into our bakery and let the aroma of freshly 
            baked goodness envelop you, as we invite you to experience the sweet enchantment that 
            awaits.
          </p>
          <button className="know-more-btn">Know More</button>
        </div>
        
        <div className="about-images">
          <div className="logo-circle-large">
            <span className="logo-text">Jeden</span>
            <span className="logo-subtitle">The Cake expert</span>
          </div>
          <div className="shop-image-container">
            <img 
              src="https://images.unsplash.com/photo-1689037676470-b72230d5236e" 
              alt="Jeden Cake Shop Interior" 
              className="shop-image"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProductGallery = () => {
  const products = [
    { image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d', name: 'Wedding Cakes' },
    { image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c', name: 'Chocolate Brownies' },
    { image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002', name: 'Breakfast Items' },
    { image: 'https://images.unsplash.com/photo-1623334044303-241021148842', name: 'Fresh Croissants' },
    { image: 'https://images.pexels.com/photos/298217/pexels-photo-298217.jpeg', name: 'Cookie Varieties' },
    { image: 'https://images.unsplash.com/photo-1534432182912-63863115e106', name: 'Assorted Pastries' }
  ];

  return (
    <section className="product-gallery">
      <div className="gallery-grid">
        {products.map((product, index) => (
          <div key={index} className="gallery-item">
            <img src={product.image} alt={product.name} className="gallery-image" />
            <div className="gallery-overlay">
              <h3 className="gallery-title">{product.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section className="contact-section">
    <div className="contact-content">
      <div className="contact-info">
        <h2 className="contact-title">Visit Our Store</h2>
        <div className="contact-details">
          <div className="contact-item">
            <h3>Address</h3>
            <p>Shop No. 9, Kapila Society, Building A, Sahar Rd, opp. NEXA Showroom, Navpada, Andheri East, Mumbai – 400059</p>
          </div>
          <div className="contact-item">
            <h3>Phone</h3>
            <p>+91 8868877077</p>
          </div>
          <div className="contact-item">
            <h3>Email</h3>
            <p>info@jedencakes.in</p>
          </div>
        </div>
      </div>
      <div className="contact-image">
        <img 
          src="https://images.unsplash.com/photo-1657498023828-1e0181449d9f" 
          alt="Bakery Display Cases" 
          className="contact-shop-image"
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-section">
        <div className="logo-circle">
          <span className="logo-text">Jeden</span>
          <span className="logo-subtitle">The Cake expert</span>
        </div>
      </div>
      <div className="footer-section">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className="footer-section">
        <h3>Contact Info</h3>
        <p>Mumbai | Thane | Palghar</p>
        <p>+91 8868877077</p>
        <p>info@jedencakes.in</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2025 Jeden Cakes. All rights reserved.</p>
    </div>
  </footer>
);

// Main App Component
function App() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setActiveDropdown(null);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <SocialSidebar />
      <Header activeDropdown={activeDropdown} setActiveDropdown={setActiveDropdown} />
      <main>
        <HeroSection />
        <CategorySection />
        <AboutSection />
        <ProductGallery />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;