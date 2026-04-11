import { useState, useEffect } from 'react';
import './App.css';
import Box from './components/box';
import MockTest from './pages/MockTest';
import Addmission from './pages/addmission';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import { Link, Routes, Route, Navigate } from 'react-router-dom';
// Sabhi required icons
import { 
  MapPin, Phone, Mail, Facebook, Youtube, Globe, 
  ArrowUp, Moon, Sun, Plus, X, MessageCircle, Share2, 
  FileText, GraduationCap, Users, Map, PhoneCall 
} from 'lucide-react';
import ContactForm from './components/ContactForm';
import Gallery from './pages/gallery';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [isFabOpen, setIsFabOpen] = useState(false);

    // --- Dark Mode State ---
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem('theme') === 'dark' ? true : false
    );

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    const courses = [
        { name: 'Web Development', price: 8999, desc: 'HTML, CSS, JavaScript, React, Node.js', icon: '💻' },
        { name: 'Data Science', price: 7499, desc: 'Python, ML, Data Analysis, AI', icon: '📊' },
        { name: 'Mobile App Dev', price: 8999, desc: 'Flutter, React Native, Android, iOS', icon: '📱' },
        { name: 'Cloud Computing', price: 22000, desc: 'AWS, Azure, DevOps, Docker', icon: '☁️' },
        { name: 'CCC/BCC', price: 1499, desc: 'Basic Computer Course Certification', icon: '💻' },
        { name: 'Tally Prime', price: 3499, desc: 'Accounting & GST Software Training', icon: '📈' }
    ];

    // Smooth Scroll Function for FAB & Links
    const scrollToSection = (id) => {
        setIsFabOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="App">
            <div className="progress-bar" />

            {/* --- Navbar --- */}
            <nav className="navbar">
                {isMenuOpen && (
  <div className="nav-overlay" onClick={() => setIsMenuOpen(false)}></div>
)}
                <div className="nav-container">
                    <div className="logo">
                        <img src='logo3.png' alt="logo" />
                    </div>

                    <ul className={`nav-menu ${isMenuOpen ? 'nav-menu-open' : ''}`}>
                        <li><Link to="/"><b>🏠 Home</b></Link></li>
                        <li><Link to="/Gallery"><b>💻 Gallery</b></Link></li>
                        <li><Link to="/addmission" onClick={() => setIsMenuOpen(false)}><b>📝 Admission</b></Link></li>

                        {user ? (
                            <li><Link to="/AdminDashboard" onClick={() => setIsMenuOpen(false)}><b>📊 Dashboard</b></Link></li>
                        ) : (
                            <li><Link to="/AuthPage" onClick={() => setIsMenuOpen(false)}><b>🔑 Login</b></Link></li>
                        )}

                        <li><Link to="/MockTest" onClick={() => setIsMenuOpen(false)}><b>✍️ Mock Test</b></Link></li>
                        <li><Link to="/ContactForm"><b>📞 Contact</b></Link></li>
                        
                        <li className="theme-toggle-li">
                            <button 
                                className={`theme-toggle-btn ${darkMode ? 'is-dark' : 'is-light'}`} 
                                onClick={() => setDarkMode(!darkMode)}
                                title="Toggle Theme"
                            >
                                {darkMode ? <Sun size={20} fill="#f1c40f" color="#f1c40f" /> : <Moon size={20} fill="#2c3e50" color="#2c3e50" />}
                            </button>
                        </li>
                    </ul>

                    <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
                    </button>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={
                    <>
                        {/* Hero Section */}
                        <section id="home" className="hero">
                            <div className="hero-content">
                                <div style={{ minHeight: '1.2em', marginBottom: '10px' }}>
                                    <h1 className="typewriter-main">Welcome To Shine Classes</h1>
                                </div>
                                <div className="subtitle-reveal">
                                    {"Master Computer Courses with Expert Training".split("").map((char, index) => (
                                        <span key={index} className="letter-pop" style={{ animationDelay: `${index * 0.05}s`, minWidth: char === " " ? "8px" : "auto" }}>
                                            {char}
                                        </span>
                                    ))}
                                </div>
                                <div className="hero-buttons" style={{ marginTop: '30px' }}>
                                    <Link to="/ContactForm" className="cta-button">Join Now</Link>
                                    <Link to="/MockTest" className="cta-secondary">Free Mock Test</Link>
                                </div>
                            </div>
                        </section>

                        <Box />

                        {/* Student Success Section */}
                        <section id="student-success" className="section testimonials">
                            <h2 className="section-title">Student Success</h2>
                            <div className="testimonials-grid">
                                <div className="testimonial">
                                    <div className="testimonial-avatar">
                                        <img src="nikhil.jpg" alt="Nikhil S." />
                                        <div className="hover-details">
                                            <span className="name">Nikhil S.</span>
                                            <span className="course">Web Development</span>
                                            <span className="rating">⭐⭐⭐⭐⭐</span>
                                        </div>
                                    </div>
                                    <p>"Got placed at Google after Web Dev course! ⭐⭐⭐⭐⭐"</p>
                                    <span>- Nikhil S.</span>
                                </div>

                                <div className="testimonial">
                                    <div className="testimonial-avatar">
                                        <img src="priya.jpg" alt="Priya K." />
                                        <div className="hover-details">
                                            <span className="name">Priya K.</span>
                                            <span className="course">Data Science</span>
                                            <span className="rating">⭐⭐⭐⭐⭐</span>
                                        </div>
                                    </div>
                                    <p>"Best Data Science training in Lucknow! 🔥"</p>
                                    <span>- Priya K.</span>
                                </div>

                                <div className="testimonial">
                                    <div className="testimonial-avatar">
                                        <img src="boys.jpg" alt="Amit M." />
                                        <div className="hover-details">
                                            <span className="name">Amit M.</span>
                                            <span className="course">Mobile App Dev</span>
                                            <span className="rating">⭐⭐⭐⭐</span>
                                        </div>
                                    </div>
                                    <p>"100% practical training. Loved it!"</p>
                                    <span>- Amit M.</span>
                                </div>
                            </div>
                        </section>

                        {/* Courses Section */}
                        <section id="courses" className="section">
                            <h2 className="section-title">Our Computer Courses</h2>
                            <div className="courses-grid">
                                {courses.map((course, index) => (
                                    <div key={index} className="course-card">
                                        <div className="course-icon">{course.icon}</div>
                                        <h3>{course.name}</h3>
                                        <p>{course.desc}</p>
                                        <span className="course-price">₹{course.price.toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Quick Actions */}
                        <section id="actions" className="section quick-links-section">
                            <h2 className="section-title">Quick Actions</h2>
                            <div className="quick-links">
                                <Link to="/addmission" className="quick-link">➕ Admission Form</Link>
                                <Link to="/MockTest" className="quick-link">✅ Free Mock Test</Link>
                                <Link to="/ContactForm" className="quick-link">📞 Contact Us</Link>
                                <a href="https://wa.me/918601823230" className="quick-link whatsapp">💬 WhatsApp Chat</a>
                            </div>
                        </section>
                    </>
                } />

                {/* Sub Pages */}
                <Route path="/Gallery" element={<Gallery isAdmin={true} />} />
                <Route path="/MockTest" element={<MockTest />} />
                <Route path="/addmission" element={<Addmission />} />
                <Route path="/AuthPage" element={<AuthPage setAuth={setUser} />} />
                <Route path="/ContactForm" element={<ContactForm />} />
                <Route path="/AdminDashboard" element={user ? <AdminDashboard username={user} logout={() => setUser(null)} /> : <Navigate to="/AuthPage" />} />
            </Routes>

            {/* --- CIRCULAR FLOATING ACTION BUTTON (6 OPTIONS) --- */}
            <div className={`fab-container ${isFabOpen ? 'fab-active' : ''}`}>
                <div className="fab-options-round">
                    <button className="fab-item pos-1" onClick={() => scrollToSection('student-success')} title="Student Success">
                        <GraduationCap size={20} color="#e91e63" />
                        <span className="fab-label">Success</span>
                    </button>

                   <a href="https://shineclassesandcomputer.com/site/shine/teachers" className="fab-item pos-2" onClick={() => setIsFabOpen(false)} title="Faculty">
                        <Users size={20} color="#673ab7" />
                        <span className="fab-label">Faculty</span>
                    </a>

                    <a href="https://wa.me/918601823230" className="fab-item pos-3" title="WhatsApp Chat">
                        <MessageCircle size={20} color="#25D366" />
                        <span className="fab-label">WhatsApp</span>
                    </a>

                    <a href="tel:+919250496682" className="fab-item pos-4" title="Call Us">
                        <Phone size={20} color="#ff9800" />
                        <span className="fab-label">Call</span>
                    </a>

                    <a href="https://www.google.com/maps" target="_blank" rel="noreferrer" className="fab-item pos-5" title="View Location">
                        <Map size={20} color="#4caf50" />
                        <span className="fab-label">Location</span>
                    </a>

                    <Link to="/addmission" className="fab-item pos-6" onClick={() => setIsFabOpen(false)} title="Apply Now">
                        <FileText size={20} color="#2196f3" />
                        <span className="fab-label">Apply</span>
                    </Link>
                </div>

                <button className="fab-main-btn" onClick={() => setIsFabOpen(!isFabOpen)}>
                    {isFabOpen ? <X size={28} /> : <Plus size={28} />}
                </button>
            </div>

            {/* --- Footer --- */}
            <footer id="contact" className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <img src="/logo3.png" alt="Shine Logo" className="footer-logo" />
                        <div className="footer-brand-box">Shine Classes</div>
                        <p className="footer-description">SHINE CLASSES is a beacon of educational excellence, providing top-tier training for BTech students and computer professionals.</p>
                        <div className="footer-socials">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="https://youtube.com/@computercodingwithshine"><Youtube size={20} /></a>
                            <a href="#"><Globe size={20} /></a>
                        </div>
                    </div>
                    <div className="footer-section">
                        <h3 className="footer-heading">Address</h3>
                        <div className="footer-contact-list">
                            <p><MapPin size={18} className="icon-green" /> HARIOM NAGAR, GORAKHPUR</p>
                            <p><Phone size={18} className="icon-green" /> 7347853813</p>
                            <p><Mail size={18} className="icon-green" /> shineclasses25@gmail.com</p>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>COPYRIGHT © 2026 SHINE CLASSES . ALL RIGHTS RESERVED.</p>
                    <div className="scroll-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}><ArrowUp size={20} /></div>
                </div>
            </footer>
        </div>
    );
}

export default App;