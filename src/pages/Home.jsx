import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  const [content, setContent] = useState({
    homeContent: {},
    carousels: [],
    features: [],
    destinations: []
  });
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchContent();
    checkUser();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/content/home');
      setContent(response.data.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkUser = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return '';
    if (imageUrl.startsWith('http')) return imageUrl;
    if (imageUrl.startsWith('/')) return imageUrl;
    return `http://localhost:5000${imageUrl}`;
  };

  if (loading) {
    return (
      <div className="container-fluid bg-light min-vh-100 py-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid p-0">
      {/* Hero Carousel */}
      <div id="carouselExampleCaptions" className="carousel slide w-100" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {content.carousels.map((_, index) => (
            <button 
              key={index}
              type="button" 
              data-bs-target="#carouselExampleCaptions" 
              data-bs-slide-to={index} 
              className={index === 0 ? "active" : ""} 
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="carousel-inner">
          {content.carousels.length > 0 ? (
            content.carousels.map((carousel, index) => (
              <div key={carousel._id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                <img 
                  src={getImageUrl(carousel.imageUrl)} 
                  className="d-block w-100" 
                  style={{height: '80vh', objectFit: 'cover'}} 
                  alt={carousel.altText}
                />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="fw-bold display-4">{carousel.title}</h2>
                  <p className="lead fs-4">{carousel.description}</p>
                  <Link to="/destinations" className="btn btn-primary btn-lg px-4 me-3 btn-enhanced">
                    <i className="fas fa-map me-2"></i>Explore Now
                  </Link>
                </div>
              </div>
            ))
          ) : (
            // Default carousel items if no data from database
            <>
              <div className="carousel-item active">
                <img 
                  src="/images/Bastar-Palace.jpg" 
                  className="d-block w-100" 
                  style={{height: '80vh', objectFit: 'cover'}} 
                  alt="Bastar Palace"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="fw-bold display-4">Bastar Palace</h2>
                  <p className="lead fs-4">Delve into the fascinating history of Bastar while strolling through the Bastar Palace.</p>
                  <Link to="/destinations" className="btn btn-primary btn-lg px-4 me-3 btn-enhanced">
                    <i className="fas fa-map me-2"></i>Explore Now
                  </Link>
                </div>
              </div>
              <div className="carousel-item">
                <img 
                  src="/images/Chitrakote-Waterfalls.jpg" 
                  className="d-block w-100" 
                  style={{height: '80vh', objectFit: 'cover'}} 
                  alt="Chitrakote Waterfalls"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="fw-bold display-4">Chitrakote Waterfalls</h2>
                  <p className="lead fs-4">Known as the Niagara Falls of India, Chitrakote Waterfalls is a spectacular sight.</p>
                  <Link to="/destinations" className="btn btn-primary btn-lg px-4 me-3 btn-enhanced">
                    <i className="fas fa-map me-2"></i>Explore Now
                  </Link>
                </div>
              </div>
              <div className="carousel-item">
                <img 
                  src="/images/Tirathgarh-Falls.jpg" 
                  className="d-block w-100" 
                  style={{height: '80vh', objectFit: 'cover'}} 
                  alt="Tirathgarh Falls"
                />
                <div className="carousel-caption d-none d-md-block">
                  <h2 className="fw-bold display-4">Tirathgarh Falls</h2>
                  <p className="lead fs-4">Experience the majestic beauty of one of India's most stunning waterfalls.</p>
                  <Link to="/destinations" className="btn btn-primary btn-lg px-4 me-3 btn-enhanced">
                    <i className="fas fa-map me-2"></i>Explore Now
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
        
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Statistics Section */}
      <section className="py-5 bg-primary text-white statistics-section">
        <div className="container">
          <div className="row text-center">
            <div className="col-12 mb-4">
              <h2 className="fw-bold">Why Choose Chhattisgarh Tourism?</h2>
              <p className="lead">Discover what makes us the preferred choice for travelers</p>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="p-4">
                <i className="fas fa-users fa-3x mb-3 text-warning"></i>
                <h3 className="fw-bold">50K+</h3>
                <p className="mb-0">Happy Visitors</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="p-4">
                <i className="fas fa-map-marked-alt fa-3x mb-3 text-warning"></i>
                <h3 className="fw-bold">25+</h3>
                <p className="mb-0">Destinations</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="p-4">
                <i className="fas fa-star fa-3x mb-3 text-warning"></i>
                <h3 className="fw-bold">4.8</h3>
                <p className="mb-0">Average Rating</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <div className="p-4">
                <i className="fas fa-award fa-3x mb-3 text-warning"></i>
                <h3 className="fw-bold">15+</h3>
                <p className="mb-0">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Welcome Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10 text-center">
              <h1 className="display-4 fw-bold text-primary mb-4">
                {content.homeContent?.welcomeTitle || 'Welcome to Chhattisgarh Tourism'}
              </h1>
              <p className="lead mb-5 fs-5">
                {content.homeContent?.welcomeDescription || 'Discover the hidden gems of Central India with our comprehensive guide to Chhattisgarh\'s most beautiful destinations.'}
              </p>
              
              <div className="row g-4">
                {content.features.length > 0 ? (
                  content.features.map((feature) => (
                    <div key={feature._id} className="col-md-4">
                      <div className="card h-100 border-0 shadow-lg hover-lift">
                        <div className="card-body text-center p-4">
                          <i className={`${feature.icon} fa-3x text-primary mb-3`}></i>
                          <h5 className="card-title fw-bold">{feature.title}</h5>
                          <p className="card-text">{feature.description}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  // Default features if no data from database
                  <>
                    <div className="col-md-4">
                      <div className="card h-100 border-0 shadow-lg hover-lift">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-mountain fa-3x text-primary mb-3"></i>
                          <h5 className="card-title fw-bold">Natural Wonders</h5>
                          <p className="card-text">Explore breathtaking waterfalls, dense forests, and pristine landscapes that will leave you spellbound.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="card h-100 border-0 shadow-lg hover-lift">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-landmark fa-3x text-primary mb-3"></i>
                          <h5 className="card-title fw-bold">Cultural Heritage</h5>
                          <p className="card-text">Immerse yourself in the rich tribal culture and historical monuments that tell stories of ancient times.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="card h-100 border-0 shadow-lg hover-lift">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-utensils fa-3x text-primary mb-3"></i>
                          <h5 className="card-title fw-bold">Local Cuisine</h5>
                          <p className="card-text">Savor authentic tribal cuisine and traditional flavors that will tantalize your taste buds.</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Highlights Section */}
      <section className="py-5 bg-success text-white">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5">Best Time to Visit</h2>
              <p className="lead">Plan your trip according to the seasons</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="text-center p-4">
                <i className="fas fa-sun fa-3x mb-3 text-warning"></i>
                <h4 className="fw-bold">Summer (Mar-Jun)</h4>
                <p>Perfect for exploring waterfalls and water activities</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <i className="fas fa-cloud-rain fa-3x mb-3 text-warning"></i>
                <h4 className="fw-bold">Monsoon (Jul-Sep)</h4>
                <p>Lush greenery and spectacular waterfall views</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <i className="fas fa-leaf fa-3x mb-3 text-warning"></i>
                <h4 className="fw-bold">Autumn (Oct-Nov)</h4>
                <p>Pleasant weather for outdoor activities and sightseeing</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <i className="fas fa-snowflake fa-3x mb-3 text-warning"></i>
                <h4 className="fw-bold">Winter (Dec-Feb)</h4>
                <p>Comfortable temperatures for cultural tours and festivals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User-specific section for logged-in users */}
      {user && (
        <section className="py-5 bg-primary text-white">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-12 col-lg-8">
                <h2 className="fw-bold mb-4 display-5">Welcome back, {user.firstName}!</h2>
                <p className="lead mb-4 fs-5">Ready to explore more destinations? Check out our featured locations below.</p>
                
                {content.destinations.length > 0 && (
                  <div className="row g-4 mt-4">
                    {content.destinations.slice(0, 3).map((destination) => (
                      <div key={destination._id} className="col-md-4">
                        <div className="card bg-dark text-white hover-lift">
                          <img 
                            src={destination.imageUrl} 
                            className="card-img-top" 
                            alt={destination.name}
                            style={{height: '200px', objectFit: 'cover'}}
                          />
                          <div className="card-body">
                            <h5 className="card-title fw-bold">{destination.name}</h5>
                            <p className="card-text">{destination.location}</p>
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="badge bg-warning text-dark">{destination.category}</span>
                              <div className="text-warning">
                                {[...Array(5)].map((_, i) => (
                                  <i key={i} className={`fas fa-star ${i < destination.rating ? 'text-warning' : 'text-muted'}`}></i>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="mt-4">
                  <Link to="/destinations" className="btn btn-light btn-lg px-4 me-3">
                    <i className="fas fa-map me-2"></i>Explore All Destinations
                  </Link>
                  <Link to="/admin" className="btn btn-outline-light btn-lg px-4">
                    <i className="fas fa-cog me-2"></i>Admin Panel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5 text-primary">What Our Visitors Say</h2>
              <p className="lead">Real experiences from real travelers</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body p-4">
                  <div className="text-warning mb-3">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="card-text fs-6">"The Chitrakote Waterfalls were absolutely breathtaking! The tour was well-organized and our guide was very knowledgeable about the local culture."</p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Sarah Johnson</h6>
                      <small className="text-muted">Travel Blogger</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body p-4">
                  <div className="text-warning mb-3">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="card-text fs-6">"Bastar Palace was a cultural revelation. The architecture and history behind it are fascinating. Highly recommend for history buffs!"</p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Michael Chen</h6>
                      <small className="text-muted">History Enthusiast</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body p-4">
                  <div className="text-warning mb-3">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="card-text fs-6">"The tribal cuisine was amazing! I loved trying the local dishes and learning about the traditional cooking methods."</p>
                  <div className="d-flex align-items-center mt-3">
                    <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Priya Sharma</h6>
                      <small className="text-muted">Food Blogger</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5 text-primary">Latest News & Updates</h2>
              <p className="lead">Stay updated with the latest tourism news</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Kanger-Valley-National-Park.jpg" className="card-img-top" alt="Wildlife" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-success mb-2">Wildlife</span>
                  <h5 className="card-title fw-bold">New Wildlife Sanctuary Opens</h5>
                  <p className="card-text">Discover the newly opened wildlife sanctuary featuring rare species and guided tours.</p>
                  <small className="text-muted">Published: 2 days ago</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Dandak-Caves.jpg" className="card-img-top" alt="Adventure" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-warning mb-2">Adventure</span>
                  <h5 className="card-title fw-bold">Adventure Tourism Boost</h5>
                  <p className="card-text">New adventure activities including rock climbing and cave exploration now available.</p>
                  <small className="text-muted">Published: 1 week ago</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Bastar-Palace.jpg" className="card-img-top" alt="Culture" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-info mb-2">Culture</span>
                  <h5 className="card-title fw-bold">Cultural Festival Announced</h5>
                  <p className="card-text">Annual tribal cultural festival to showcase traditional arts, music, and dance.</p>
                  <small className="text-muted">Published: 3 days ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5 text-primary">Essential Travel Tips</h2>
              <p className="lead">Make your journey smooth and enjoyable</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-calendar-alt fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Best Time to Visit</h5>
                <p className="small">October to March offers the most pleasant weather for sightseeing and outdoor activities.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-car fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Transportation</h5>
                <p className="small">Rent a car or hire local guides for the best experience exploring remote destinations.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-hotel fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Accommodation</h5>
                <p className="small">Book accommodations in advance, especially during peak tourist seasons and festivals.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Safety Tips</h5>
                <p className="small">Always carry water, wear comfortable shoes, and respect local customs and traditions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold display-5 text-primary mb-4">Explore Our Destinations</h2>
              <p className="lead mb-4">Discover the diverse landscapes and attractions across Chhattisgarh</p>
              <div className="row g-3">
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-mountain text-primary me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Waterfalls</h6>
                      <small className="text-muted">5 locations</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-tree text-success me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">National Parks</h6>
                      <small className="text-muted">3 parks</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-landmark text-warning me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Historical Sites</h6>
                      <small className="text-muted">8 monuments</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-camera text-info me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Scenic Spots</h6>
                      <small className="text-muted">12 locations</small>
                    </div>
                  </div>
                </div>
              </div>
              <Link to="/destinations" className="btn btn-primary btn-lg mt-4">
                <i className="fas fa-map me-2"></i>View All Destinations
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="bg-light rounded p-4 text-center" style={{height: '400px'}}>
                <i className="fas fa-map-marked-alt fa-5x text-primary mb-3"></i>
                <h4 className="fw-bold">Interactive Map</h4>
                <p className="text-muted">Explore our destinations on an interactive map to plan your perfect itinerary.</p>
                <button className="btn btn-outline-primary">Launch Map</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5 text-primary">Latest News & Updates</h2>
              <p className="lead">Stay updated with the latest tourism news</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Kanger-Valley-National-Park.jpg" className="card-img-top" alt="Wildlife" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-success mb-2">Wildlife</span>
                  <h5 className="card-title fw-bold">New Wildlife Sanctuary Opens</h5>
                  <p className="card-text">Discover the newly opened wildlife sanctuary featuring rare species and guided tours.</p>
                  <small className="text-muted">Published: 2 days ago</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Dandak-Caves.jpg" className="card-img-top" alt="Adventure" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-warning mb-2">Adventure</span>
                  <h5 className="card-title fw-bold">Adventure Tourism Boost</h5>
                  <p className="card-text">New adventure activities including rock climbing and cave exploration now available.</p>
                  <small className="text-muted">Published: 1 week ago</small>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg hover-lift">
                <img src="/images/Bastar-Palace.jpg" className="card-img-top" alt="Culture" style={{height: '200px', objectFit: 'cover'}} />
                <div className="card-body p-4">
                  <span className="badge bg-info mb-2">Culture</span>
                  <h5 className="card-title fw-bold">Cultural Festival Announced</h5>
                  <p className="card-text">Annual tribal cultural festival to showcase traditional arts, music, and dance.</p>
                  <small className="text-muted">Published: 3 days ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold display-5 text-primary">Essential Travel Tips</h2>
              <p className="lead">Make your journey smooth and enjoyable</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-calendar-alt fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Best Time to Visit</h5>
                <p className="small">October to March offers the most pleasant weather for sightseeing and outdoor activities.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-car fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Transportation</h5>
                <p className="small">Rent a car or hire local guides for the best experience exploring remote destinations.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-hotel fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Accommodation</h5>
                <p className="small">Book accommodations in advance, especially during peak tourist seasons and festivals.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="text-center p-4">
                <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
                <h5 className="fw-bold">Safety Tips</h5>
                <p className="small">Always carry water, wear comfortable shoes, and respect local customs and traditions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold display-5 text-primary mb-4">Explore Our Destinations</h2>
              <p className="lead mb-4">Discover the diverse landscapes and attractions across Chhattisgarh</p>
              <div className="row g-3">
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-mountain text-primary me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Waterfalls</h6>
                      <small className="text-muted">5 locations</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-tree text-success me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">National Parks</h6>
                      <small className="text-muted">3 parks</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-landmark text-warning me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Historical Sites</h6>
                      <small className="text-muted">8 monuments</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <i className="fas fa-camera text-info me-3"></i>
                    <div>
                      <h6 className="mb-0 fw-bold">Scenic Spots</h6>
                      <small className="text-muted">12 locations</small>
                    </div>
                  </div>
                </div>
              </div>
              <Link to="/destinations" className="btn btn-primary btn-lg mt-4 btn-enhanced">
                <i className="fas fa-map me-2"></i>View All Destinations
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="bg-light rounded p-4 text-center map-placeholder" style={{height: '400px'}}>
                <i className="fas fa-map-marked-alt fa-5x text-primary mb-3"></i>
                <h4 className="fw-bold">Interactive Map</h4>
                <p className="text-muted">Explore our destinations on an interactive map to plan your perfect itinerary.</p>
                <button className="btn btn-outline-primary btn-enhanced">Launch Map</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-success text-white">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 col-lg-8">
              <h2 className="fw-bold mb-4 display-5">
                {content.homeContent?.ctaTitle || 'Ready to Explore?'}
              </h2>
              <p className="lead mb-4 fs-5">
                {content.homeContent?.ctaDescription || 'Join our community and start your journey through the heart of India.'}
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/signup" className="btn btn-light btn-lg px-4 btn-enhanced">
                  <i className="fas fa-user-plus me-2"></i>Get Started
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg px-4 btn-enhanced">
                  <i className="fas fa-sign-in-alt me-2"></i>Sign In
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg px-4 btn-enhanced">
                  <i className="fas fa-envelope me-2"></i>Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 col-lg-8">
              <h2 className="fw-bold mb-4">Stay Updated</h2>
              <p className="lead mb-4">Subscribe to our newsletter for the latest travel updates, exclusive offers, and insider tips.</p>
              <div className="row g-3 justify-content-center">
                <div className="col-md-8">
                  <div className="input-group">
                    <input type="email" className="form-control form-control-lg" placeholder="Enter your email address" />
                    <button className="btn btn-warning btn-lg px-4" type="button">
                      <i className="fas fa-paper-plane me-2"></i>Subscribe
                    </button>
                  </div>
                </div>
              </div>
              <small className="text-light mt-3 d-block">We respect your privacy. Unsubscribe at any time.</small>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fab" title="Quick Contact">
        <i className="fas fa-comments"></i>
      </div>

      {/* Enhanced Footer Section */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <h5 className="fw-bold mb-3">About Chhattisgarh Tourism</h5>
              <p className="text-muted">Discover the heart of India through our comprehensive guide to Chhattisgarh's most beautiful destinations, rich culture, and warm hospitality.</p>
              <div className="d-flex gap-3">
                <a href="#" className="text-white"><i className="fab fa-facebook fa-lg"></i></a>
                <a href="#" className="text-white"><i className="fab fa-twitter fa-lg"></i></a>
                <a href="#" className="text-white"><i className="fab fa-instagram fa-lg"></i></a>
                <a href="#" className="text-white"><i className="fab fa-youtube fa-lg"></i></a>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li><Link to="/destinations" className="text-muted text-decoration-none">Destinations</Link></li>
                <li><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
                <li><Link to="/login" className="text-muted text-decoration-none">Login</Link></li>
                <li><Link to="/signup" className="text-muted text-decoration-none">Sign Up</Link></li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6">
              <h6 className="fw-bold mb-3">Popular Destinations</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-muted text-decoration-none">Chitrakote Waterfalls</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Bastar Palace</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Tirathgarh Falls</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Kanger Valley</a></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h6 className="fw-bold mb-3">Contact Info</h6>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                <span className="text-muted">Raipur, Chhattisgarh</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-phone me-2 text-primary"></i>
                <span className="text-muted">+91 123 456 7890</span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <i className="fas fa-envelope me-2 text-primary"></i>
                <span className="text-muted">info@cgtourism.com</span>
              </div>
            </div>
          </div>
          <hr className="my-4" />
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0 text-muted">&copy; 2024 Chhattisgarh Tourism. All rights reserved.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <a href="#" className="text-muted text-decoration-none me-3">Privacy Policy</a>
              <a href="#" className="text-muted text-decoration-none me-3">Terms of Service</a>
              <a href="#" className="text-muted text-decoration-none">Cookie Policy</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
