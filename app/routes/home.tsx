import type { Route } from "./+types/home";
import { useState, useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Best things for everything - Google" },
    { name: "description", content: "Discover 1,000 top products" },
  ];
}

// Add responsive styles
const styles = `
  .hamburger {
    display: none;
    flex-direction: column;
    cursor: pointer;
    gap: 5px;
    width: 30px;
    height: 24px;
    position: relative;
  }
  
  .hamburger span {
    width: 25px;
    height: 2px;
    background-color: #202124;
    transition: all 0.3s ease;
    display: block;
    position: absolute;
  }
  
  .hamburger span:nth-child(1) {
    top: 0;
  }
  
  .hamburger span:nth-child(2) {
    top: 50%;
    transform: translateY(-50%);
  }
  
  .hamburger span:nth-child(3) {
    bottom: 0;
  }
  
  .hamburger.open span:nth-child(1) {
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
  }
  
  .hamburger.open span:nth-child(2) {
    opacity: 0;
  }
  
  .hamburger.open span:nth-child(3) {
    bottom: 50%;
    transform: translateY(50%) rotate(-45deg);
  }
  
  .mobile-menu {
    display: none;
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    z-index: 999;
  }
  
  .mobile-menu.open {
    display: block;
  }
  
  .mobile-menu a {
    display: block;
    padding: 15px;
    color: #202124;
    text-decoration: none;
    border-bottom: 1px solid #e0e0e0;
  }
  
  @media (max-width: 1024px) {
    .nav-links {
      display: none !important;
    }
    .hamburger {
      display: flex !important;
    }
    .product-grid-4 {
      grid-template-columns: repeat(2, 1fr) !important;
    }
    .middle-section {
      grid-template-columns: 1fr !important;
      gap: 30px !important;
    }
    .ai-mode-grid {
      grid-template-columns: 1fr !important;
      padding: 40px 30px !important;
    }
    .trending-grid {
      grid-template-columns: 1fr !important;
      display: flex !important;
      flex-direction: column !important;
    }
    .trending-text {
      order: 1 !important;
      padding: 60px 40px !important;
      min-height: 350px !important;
    }
    .trending-large-image {
      order: 2 !important;
      grid-row: span 1 !important;
      min-height: 600px !important;
      max-height: 600px !important;
      background-color: transparent !important;
    }
    .trending-large-image img {
      object-fit: contain !important;
      max-height: 600px !important;
    }
    .small-product-images {
      order: 3 !important;
    }
    .trending-text h2 {
      font-size: 32px !important;
    }
    .sunglasses-grid {
      grid-template-columns: 1fr !important;
    }
    .footer-grid {
      grid-template-columns: 1fr !important;
      gap: 40px !important;
    }
    .footer-right {
      text-align: left !important;
    }
    .hero-title {
      font-size: 48px !important;
    }
    .section-title {
      font-size: 36px !important;
    }
    .middle-header {
      font-size: 36px !important;
    }
  }
  
  @media (max-width: 768px) {
    .navbar {
      padding: 15px 20px !important;
    }
    .main-content {
      padding: 80px 15px 30px 15px !important;
    }
    .product-grid-4 {
      grid-template-columns: 1fr !important;
      gap: 15px !important;
    }
    .hero-title {
      font-size: 36px !important;
    }
    .section-title {
      font-size: 28px !important;
    }
    .middle-header {
      font-size: 28px !important;
    }
    .ai-mode-grid {
      padding: 30px 20px !important;
    }
    .ai-mode-title {
      font-size: 32px !important;
    }
    .category-card {
      min-width: 160px !important;
    }
    .category-image {
      width: 160px !important;
      height: 160px !important;
      background-color: white !important;
      border: 1px solid #e0e0e0 !important;
      padding: 30px !important;
    }
    .category-image img {
      max-width: 120px !important;
      max-height: 120px !important;
    }
    .trending-text {
      padding: 20px 15px !important;
      min-height: auto !important;
    }
    .trending-text p {
      margin-bottom: 8px !important;
      font-size: 11px !important;
    }
    .trending-text h2 {
      font-size: 24px !important;
      line-height: 1.2 !important;
    }
    .trending-large-image {
      min-height: auto !important;
      max-height: 500px !important;
      background-color: transparent !important;
      padding: 10px !important;
    }
    .trending-large-image img {
      max-height: 500px !important;
    }
    .sunglasses-text {
      font-size: 28px !important;
      padding: 40px 30px !important;
    }
    .footer-content {
      padding: 40px 20px !important;
    }
    .trusted-title {
      font-size: 40px !important;
    }
    .small-product-images {
      grid-template-columns: 1fr !important;
      gap: 10px !important;
    }
    .small-product-images > div {
      padding: 12px !important;
      min-height: 150px !important;
    }
    .trending-section {
      padding: 30px 20px !important;
    }
    .trending-grid {
      gap: 15px !important;
      margin-bottom: 15px !important;
    }
  }
  
  @media (max-width: 480px) {
    .hero-title {
      font-size: 28px !important;
    }
    .section-title {
      font-size: 24px !important;
    }
    .middle-header {
      font-size: 24px !important;
    }
    .ai-mode-title {
      font-size: 24px !important;
    }
    .trusted-title {
      font-size: 32px !important;
    }
    .category-card {
      min-width: 140px !important;
    }
    .category-image {
      width: 140px !important;
      height: 140px !important;
      padding: 25px !important;
    }
    .category-image img {
      max-width: 100px !important;
      max-height: 100px !important;
    }
    .trending-text {
      padding: 18px 12px !important;
      min-height: auto !important;
    }
    .trending-text p {
      margin-bottom: 6px !important;
      font-size: 10px !important;
    }
    .trending-text h2 {
      font-size: 20px !important;
      line-height: 1.2 !important;
    }
    .small-product-images {
      gap: 8px !important;
    }
    .small-product-images > div {
      padding: 10px !important;
      min-height: 140px !important;
    }
    .trending-large-image {
      min-height: auto !important;
      max-height: 450px !important;
      background-color: transparent !important;
      padding: 8px !important;
    }
    .trending-large-image img {
      max-height: 450px !important;
    }
    .trending-section {
      padding: 20px 15px !important;
    }
    .trending-grid {
      gap: 12px !important;
      margin-bottom: 12px !important;
    }
    .sunglasses-text {
      font-size: 22px !important;
      padding: 30px 20px !important;
    }
  }
`;

const products = [
  { name: "Antiques", image: "/shops/antic.jpeg" },
  { name: "Water filters", image: "/shops/health.png" },
  { name: "Baby swings", image: "/shops/toys.png" },
  { name: "Parcels", image: "/shops/parce.jpeg" },
  { name: "Clothing", image: "/shops/cloth.jpeg" },
  { name: "Smartphones", image: "/shops/phone.jpeg" },
  { name: "Shoes", image: "/shops/shoes.jpeg" },
  { name: "Beauty", image: "/shops/beauty.png" },
  { name: "Gold Jewelry", image: "/shops/gold.jpeg" },
  { name: "Watches", image: "/shops/watchpixel.png" },
  { name: "Fresh Fruits", image: "/shops/fruits.jpeg" },
  { name: "Tripods", image: "/shops/heros.png" },
];

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        // Scrolling up or at top
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down
        setShowNavbar(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const topProducts = products.slice(0, 4);
  const middleProducts = [
    { name: "Clothing", image: "/shops/cloth.jpeg" },
    { name: "Smartphones", image: "/shops/phone.jpeg" }
  ];
  const bottomProducts = products.slice(6, 10);

  const ProductCard = ({ product, size }: { product: typeof products[0], size: "small" | "large" }) => {
    const height = size === "small" ? "200px" : "320px";
    
    return (
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid #dadce0",
          transition: "all 0.3s ease",
          cursor: "pointer",
          height: "100%"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
          e.currentTarget.style.transform = "translateY(-4px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <div style={{
          width: "100%",
          height: height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8f9fa",
          padding: "20px"
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain"
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh" }}>
      <style>{styles}</style>
      {/* Navbar */}
      <nav className="navbar" style={{
        backgroundColor: "transparent",
        padding: "20px 60px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transform: showNavbar ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s ease-in-out'
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px"
        }}>
          {/* Logo */}
          <h1 style={{
            fontSize: "24px",
            fontWeight: "500",
            margin: 0,
            color: "#202124"
          }}>
            Rating
          </h1>

          {/* Hamburger Menu */}
          <div 
            className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Nav Links */}
          <div className="nav-links" style={{
            display: "flex",
            gap: "40px",
            alignItems: "center"
          }}>
            <a href="#" style={{
              color: "#5f6368",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "400",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
            >
              Home
            </a>
            <a href="#" style={{
              color: "#5f6368",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "400",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
            >
              Products
            </a>
            <a href="#" style={{
              color: "#5f6368",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "400",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
            >
              About
            </a>
            <a href="#" style={{
              color: "#5f6368",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "400",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
        <a href="#" onClick={() => setMobileMenuOpen(false)}>Products</a>
        <a href="#" onClick={() => setMobileMenuOpen(false)}>About</a>
        <a href="#" onClick={() => setMobileMenuOpen(false)}>Contact</a>
      </div>

      {/* Main Content */}
      <div className="main-content" style={{ padding: "110px 20px 20px 20px" }}>
        {/* Hero Section */}
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto 25px auto",
          textAlign: "center",
          padding: "0 20px"
        }}>
          <h1 className="hero-title" style={{
            fontSize: "72px",
            fontWeight: "600",
            color: "#202124",
            margin: 0,
            lineHeight: "1.1"
          }}>
            Rate my
          </h1>
          <h1 className="hero-title" style={{
            fontSize: "72px",
            fontWeight: "600",
            color: "#4285f4",
            margin: 0,
            lineHeight: "1.1"
          }}>
            shop
          </h1>
        </div>

        {/* Product Layout */}
        <div style={{ 
          maxWidth: "1400px", 
          margin: "0 auto",
          padding: "0 20px"
        }}>
        {/* Top Row - 4 small cards */}
        <div className="product-grid-4" style={{ 
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          marginBottom: "25px"
        }}>
          {topProducts.map((product) => (
            <ProductCard key={product.name} product={product} size="small" />
          ))}
        </div>

        {/* Middle Row - Card, Header, Card */}
        <div className="middle-section" style={{ 
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "40px",
          marginBottom: "25px",
          alignItems: "center"
        }}>
          {/* Left Card - Clothing */}
          <ProductCard product={middleProducts[0]} size="large" />
          
          {/* Header in center */}
          <div style={{ textAlign: "center", padding: "0 20px" }}>
            <h1 className="middle-header" style={{ 
              fontSize: "48px", 
              fontWeight: "400", 
              margin: "0 0 10px 0",
              color: "#202124",
              lineHeight: "1.2"
            }}>
              Best things for
            </h1>
            <h1 className="middle-header" style={{ 
              fontSize: "48px", 
              fontWeight: "400", 
              margin: "0 0 20px 0",
              color: "#4285f4",
              lineHeight: "1.2"
            }}>
              everything
            </h1>
            <p style={{ 
              fontSize: "16px", 
              color: "#5f6368",
              margin: 0
            }}>
              Discover 1,000 top shops
            </p>
          </div>

          {/* Right Card - Smartphone */}
          <ProductCard product={middleProducts[1]} size="large" />
        </div>

        {/* Bottom Row - 4 small cards */}
        <div className="product-grid-4" style={{ 
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          marginBottom: "25px"
        }}>
          {bottomProducts.map((product) => (
            <ProductCard key={product.name} product={product} size="small" />
          ))}
        </div>

        {/* Shop Gift Ideas Section */}
        <div style={{ marginTop: "25px" }}>
          <h2 className="section-title" style={{
            fontSize: "32px",
            fontWeight: "400",
            color: "#202124",
            marginBottom: "20px"
          }}>
            Shop gift ideas by category
          </h2>

          {/* Categories Row */}
          <div style={{
            display: "flex",
            gap: "16px",
            overflowX: "auto",
            marginBottom: "25px",
            paddingBottom: "10px"
          }}>
            {[
              { name: "Apparel", image: "/shops/cloth.jpeg", bg: "#8b7355" },
              { name: "Accessories", image: "/shops/gold.jpeg", bg: "#c14b3b" },
              { name: "Beauty", image: "/shops/beauty.png", bg: "#2d6b5f" },
              { name: "Electronics", image: "/shops/watchpixel.png", bg: "#d4a43d" },
              { name: "Toys & Games", image: "/shops/toys.png", bg: "#e8dfd5" },
              { name: "Home & Garden", image: "/shops/fruits.jpeg", bg: "#7c8491" },
              { name: "Health & Wellness", image: "/shops/health.png", bg: "#8db5a8" }
            ].map((category) => (
              <div
                key={category.name}
                className="category-card"
                style={{
                  minWidth: "180px",
                  cursor: "pointer",
                  transition: "transform 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <div className="category-image" style={{
                  width: "180px",
                  height: "180px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  backgroundColor: category.bg,
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "20px"
                }}>
                  <img
                    src={category.image}
                    alt={category.name}
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain"
                    }}
                  />
                </div>
                <p style={{
                  textAlign: "center",
                  fontSize: "16px",
                  color: "#202124",
                  margin: 0
                }}>
                  {category.name}
                </p>
              </div>
            ))}
          </div>

          {/* AI Mode Section */}
          <div className="ai-mode-grid" style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "60px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
            border: "1px solid #e0e0e0"
          }}>
            <div>
              <h2 className="ai-mode-title" style={{
                fontSize: "42px",
                fontWeight: "400",
                color: "#202124",
                marginBottom: "20px",
                lineHeight: "1.2"
              }}>
                Get shopping inspiration with AI Mode.
              </h2>
              <p style={{
                fontSize: "18px",
                color: "#5f6368",
                marginBottom: "30px"
              }}>
                Use AI Mode to explore more top products.
              </p>
              <button style={{
                backgroundColor: "white",
                color: "#202124",
                border: "1px solid #dadce0",
                borderRadius: "24px",
                padding: "12px 24px",
                fontSize: "16px",
                fontWeight: "500",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f8f9fa";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "white";
                e.currentTarget.style.boxShadow = "none";
              }}
              >
                <span>+</span>
                <span>Try it now</span>
                <span>→</span>
              </button>
            </div>
            <div style={{
              position: "relative",
              borderRadius: "12px",
              overflow: "hidden"
            }}>
              <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "12px"
                }}
              >
                <source src="/shops/heros-top.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

        {/* Bottom Section with Text and Image */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "16px",
          overflow: "hidden",
          marginTop: "25px",
          padding: "60px 40px"
        }}>
          <div style={{
            textAlign: "center",
            marginBottom: "25px"
          }}>
            <h2 className="section-title" style={{
              fontSize: "32px",
              fontWeight: "400",
              color: "#202124",
              maxWidth: "900px",
              margin: "0 auto",
              lineHeight: "1.4"
            }}>
              Shop 100 of the year's trending shops — based on rating Trends.
            </h2>
          </div>
          <img
            src="/shops/heros.png"
            alt="Trending Products"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "500px",
              objectFit: "cover",
              display: "block",
              borderRadius: "12px"
            }}
          />
        </div>

        {/* Trusted By Section */}
        <div style={{
          marginTop: "40px",
          textAlign: "center",
          padding: "60px 20px"
        }}>
          <p style={{
            fontSize: "14px",
            letterSpacing: "2px",
            color: "#5f6368",
            marginBottom: "20px",
            fontWeight: "500"
          }}>
            REAL STORIES, REAL IMPACT
          </p>
          <h2 className="trusted-title" style={{
            fontSize: "56px",
            fontWeight: "600",
            color: "#202124",
            margin: "0 0 10px 0",
            lineHeight: "1.1"
          }}>
            Trusted by
          </h2>
          <h2 className="trusted-title" style={{
            fontSize: "56px",
            fontWeight: "600",
            margin: "0 0 30px 0",
            lineHeight: "1.1",
            background: "linear-gradient(90deg, #4285f4 0%, #7b5bb3 50%, #4db6ac 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            Shops Across India
          </h2>
          <p style={{
            fontSize: "18px",
            color: "#5f6368",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            See how Quantify Rating is helping businesses and customers make better decisions nationwide.
          </p>
        </div>

        {/* Trending Section */}
        <div className="trending-section" style={{
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "40px",
          marginTop: "25px"
        }}>
          <div className="trending-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
            marginBottom: "25px"
          }}>
            {/* Left Image - Spans 2 rows */}
            <div className="trending-large-image" style={{
              borderRadius: "16px",
              overflow: "hidden",
              backgroundColor: "transparent",
              gridRow: "span 2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0"
            }}>
              <img
                src="/shops/watch.png"
                alt="Trending Products"
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "850px",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </div>

            {/* Right Top - Content Card */}
            <div className="trending-text" style={{
              backgroundColor: "#d8e6f3",
              borderRadius: "16px",
              padding: "35px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center"
            }}>
              <p style={{
                fontSize: "12px",
                letterSpacing: "2px",
                color: "#1e3a5f",
                marginBottom: "15px",
                fontWeight: "600"
              }}>
                TRENDING
              </p>
              <h2 style={{
                fontSize: "34px",
                fontWeight: "400",
                color: "#1e3a5f",
                lineHeight: "1.25",
                margin: 0
              }}>
                The next level of play is here. Searches for <em style={{ fontStyle: "italic" }}>Switch 2</em> hit a high score in 2026.
              </h2>
            </div>

            {/* Right Bottom - 2 Product Images */}
            <div className="small-product-images" style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px"
            }}>
              <div className="small-product-item" style={{
                backgroundColor: "#f5f5f5",
                borderRadius: "12px",
                padding: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "180px"
              }}>
                <img
                  src="/shops/headset.png"
                  alt="Skullcandy Crusher"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain"
                  }}
                />
              </div>
              <div className="small-product-item" style={{
                backgroundColor: "#f5f5f5",
                borderRadius: "12px",
                padding: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "180px"
              }}>
                <img
                  src="/shops/socks.png"
                  alt="Bombas Merino Wool Socks"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain"
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sunglasses Trending Section */}
        <div style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "16px",
          padding: "0",
          marginTop: "25px",
          overflow: "hidden"
        }}>
          <div className="sunglasses-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0"
          }}>
            {/* Left - Dark Green Card */}
            <div className="sunglasses-text" style={{
              backgroundColor: "#2d4a3e",
              padding: "60px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "350px"
            }}>
              <p style={{
                fontSize: "12px",
                letterSpacing: "2px",
                color: "white",
                marginBottom: "40px",
                fontWeight: "600"
              }}>
                TRENDING
              </p>
              <h2 style={{
                fontSize: "36px",
                fontWeight: "400",
                color: "white",
                lineHeight: "1.4",
                margin: 0
              }}>
                Frames for all. <em style={{ fontStyle: "italic" }}>Unisex sunglasses</em> reflected a new search high this year.
              </h2>
            </div>

            {/* Right - Image */}
            <div style={{
              overflow: "hidden"
            }}>
              <img
                src="/shops/sunglasses.png"
                alt="Unisex Sunglasses"
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: "350px",
                  objectFit: "cover",
                  display: "block"
                }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer-content" style={{
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "60px",
          marginTop: "25px",
          color: "#202124",
          border: "1px solid #e0e0e0"
        }}>
          <div className="footer-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "start"
          }}>
            {/* Left Side */}
            <div>
              <h2 style={{
                fontSize: "32px",
                fontWeight: "400",
                marginBottom: "40px",
                color: "#202124"
              }}>
                Rating
              </h2>
              <div style={{
                display: "flex",
                gap: "30px",
                flexWrap: "wrap"
              }}>
                <a href="#" style={{
                  color: "#5f6368",
                  textDecoration: "none",
                  fontSize: "16px",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
                >
                  About
                </a>
                <a href="#" style={{
                  color: "#5f6368",
                  textDecoration: "none",
                  fontSize: "16px",
                  transition: "color 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "#202124"}
                onMouseLeave={(e) => e.currentTarget.style.color = "#5f6368"}
                >
                  Help
                </a>
              </div>
            </div>

            {/* Right Side */}
            <div className="footer-right" style={{
              textAlign: "right"
            }}>
              <p style={{
                fontSize: "14px",
                color: "#5f6368",
                lineHeight: "1.6",
                margin: 0
              }}>
                The rating is your go-to for gifting based on Search trends that defined the year. Editorial selections may contain branded partnerships.
              </p>
            </div>
          </div>
        </footer>
      </div>
      </div>
    </div>
  );
}