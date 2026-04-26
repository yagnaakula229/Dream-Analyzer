import { useState, useEffect, createContext, useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Star, Cloud, Sun, Eye, Brain, Heart, Sparkles, ArrowRight, User, LogOut, History, Settings, Menu, X, Loader2, BookOpen, Share2, Download } from 'lucide-react'
import axios from 'axios'

// Auth Context
const AuthContext = createContext(null)

const useAuth = () => useContext(AuthContext)

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = (token, userData) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

// Star Background Component
const StarField = () => {
  const [stars, setStars] = useState([])

  useEffect(() => {
    const newStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
      duration: Math.random() * 2 + 2
    }))
    setStars(newStars)
  }, [])

  return (
    <div className="stars">
      {stars.map(star => (
        <motion.div
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

// Floating Elements
const FloatingElements = () => {
  const elements = [
    { icon: Moon, left: '10%', top: '20%', delay: 0 },
    { icon: Star, left: '80%', top: '15%', delay: 0.5 },
    { icon: Cloud, left: '20%', top: '70%', delay: 1 },
    { icon: Sun, left: '70%', top: '60%', delay: 1.5 },
    { icon: Sparkles, left: '50%', top: '40%', delay: 2 },
  ]

  return (
    <>
      {elements.map((el, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: el.left,
            top: el.top,
            color: 'rgba(255, 255, 255, 0.1)',
            zIndex: 0
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            delay: el.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <el.icon size={60} />
        </motion.div>
      ))}
    </>
  )
}

// Navbar Component
const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Analyze', path: '/analyze' },
    { name: 'Dashboard', path: '/dashboard' },
  ]

  return (
    <motion.nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '16px 0',
        background: scrolled ? 'rgba(26, 26, 46, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
        transition: 'all 0.3s ease'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex items-center justify-between">
        <motion.div
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.05 }}
        >
          <Moon size={32} color="var(--accent)" />
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}>
            Dream Analyzer
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="flex items-center gap-3" style={{ display: 'none', md: { display: 'flex' } }}>
          {navLinks.map(link => (
            <button
              key={link.name}
              onClick={() => navigate(link.path)}
              className="btn-ghost"
              style={{ padding: '8px 16px' }}
            >
              {link.name}
            </button>
          ))}
          
          {user ? (
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--text-secondary)' }}>Hi, {user.name}</span>
              <button onClick={logout} className="btn btn-secondary" style={{ padding: '8px 16px' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => navigate('/login')} className="btn btn-ghost">
                Login
              </button>
              <button onClick={() => navigate('/register')} className="btn btn-primary">
                Sign Up
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="btn-ghost"
          style={{ display: 'block', md: { display: 'none' } }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: 'var(--primary)',
                padding: '20px',
                borderBottom: '1px solid var(--glass-border)'
              }}
            >
              {navLinks.map(link => (
                <button
                  key={link.name}
                  onClick={() => { navigate(link.path); setIsOpen(false); }}
                  className="btn-ghost w-full"
                  style={{ justifyContent: 'flex-start', padding: '12px' }}
                >
                  {link.name}
                </button>
              ))}
              {user ? (
                <button onClick={() => { logout(); setIsOpen(false); }} className="btn btn-secondary w-full mt-2">
                  <LogOut size={16} /> Logout
                </button>
              ) : (
                <div className="flex flex-col gap-2 mt-2">
                  <button onClick={() => { navigate('/login'); setIsOpen(false); }} className="btn btn-ghost w-full">
                    Login
                  </button>
                  <button onClick={() => { navigate('/register'); setIsOpen(false); }} className="btn btn-primary w-full">
                    Sign Up
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

// Landing Page
const LandingPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const features = [
    {
      icon: Brain,
      title: 'Scientific Analysis',
      description: 'Understand your dreams through the lens of psychology, neuroscience, and sleep research.'
    },
    {
      icon: Star,
      title: 'Astrological Insights',
      description: 'Discover how celestial bodies and cosmic energies influence your dream patterns.'
    },
    {
      icon: Heart,
      title: 'Health Correlations',
      description: 'Learn how your physical health, medications, and lifestyle affect your dreams.'
    },
    {
      icon: Eye,
      title: 'Symbol Dictionary',
      description: 'Explore a comprehensive database of common dream symbols and their meanings.'
    }
  ]

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <StarField />
      <FloatingElements />
      
      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
        <div className="container">
          <div className="flex flex-col items-center text-center" style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: '24px' }}
            >
              <Moon size={80} color="var(--accent)" style={{ filter: 'drop-shadow(0 0 20px rgba(233, 69, 96, 0.5))' }} />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ marginBottom: '16px' }}
            >
              Unlock the Secrets of Your{' '}
              <span className="gradient-text">Subconscious</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '40px' }}
            >
              Discover the hidden meanings behind your dreams with our AI-powered analysis combining science, astrology, and health insights.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-3"
            >
              <button onClick={() => navigate(user ? '/analyze' : '/register')} className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                Start Analyzing <ArrowRight size={20} />
              </button>
              <button onClick={() => navigate('/about')} className="btn btn-secondary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                Learn More
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '100px 0', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-5"
          >
            <h2>Multi-Dimensional <span className="gradient-text">Dream Analysis</span></h2>
            <p style={{ maxWidth: '600px', margin: '16px auto 0' }}>
              We analyze your dreams from three unique perspectives to give you the most comprehensive understanding.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card"
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent) 0%, #ff6b8a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: 'var(--glow)'
                }}>
                  <feature.icon size={36} color="white" />
                </div>
                <h3 style={{ marginBottom: '12px' }}>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '100px 0', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass"
            style={{ padding: '60px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{
              position: 'absolute',
              top: '-50%',
              left: '-50%',
              width: '200%',
              height: '200%',
              background: 'radial-gradient(circle, rgba(233, 69, 96, 0.1) 0%, transparent 70%)',
              animation: 'pulse 4s ease-in-out infinite'
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Sparkles size={48} color="var(--accent)" style={{ marginBottom: '20px' }} />
              <h2 style={{ marginBottom: '16px' }}>Ready to Explore Your Dreams?</h2>
              <p style={{ maxWidth: '500px', margin: '0 auto 32px' }}>
                Join thousands of users who have discovered the hidden meanings behind their dreams.
              </p>
              <button onClick={() => navigate(user ? '/analyze' : '/register')} className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                Get Started Now <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 0', borderTop: '1px solid var(--glass-border)', position: 'relative', zIndex: 1 }}>
        <div className="container flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 mb-2">
            <Moon size={24} color="var(--accent)" />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>Dream Analyzer</span>
          </div>
          <p style={{ fontSize: '0.875rem' }}>© 2026 Dream Analyzer. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

// Login Page
const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulated API call - replace with real backend
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock successful login
      const mockUser = { id: 1, name: formData.email.split('@')[0], email: formData.email }
      const mockToken = 'mock-jwt-token-' + Date.now()
      
      login(mockToken, mockUser)
      navigate(from, { replace: true })
    } catch (err) {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
      <StarField />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass"
        style={{ padding: '48px', width: '100%', maxWidth: '450px', position: 'relative', zIndex: 1 }}
      >
        <div className="text-center mb-4">
          <Moon size={48} color="var(--accent)" style={{ marginBottom: '16px', filter: 'drop-shadow(0 0 10px rgba(233, 69, 96, 0.5))' }} />
          <h2>Welcome Back</h2>
          <p>Sign in to continue your dream journey</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '12px 16px', background: 'rgba(255, 107, 107, 0.2)', borderRadius: '8px', marginBottom: '24px', color: 'var(--error)' }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              className="form-input"
              placeholder=" "
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <label className="form-label">Email Address</label>
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder=" "
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <label className="form-label">Password</label>
          </div>

          <div className="flex justify-between items-center mb-3" style={{ fontSize: '0.875rem' }}>
            <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: 'var(--accent)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>Remember me</span>
            </label>
            <a href="#" style={{ color: 'var(--accent)' }}>Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? <Loader2 className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} /> : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p style={{ color: 'var(--text-secondary)' }}>
            Don't have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/register'); }} style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Sign up
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

// Register Page
const RegisterPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const getPasswordStrength = (password) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return strength
  }

  const passwordStrength = getPasswordStrength(formData.password)
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong']
  const strengthColors = ['var(--error)', 'var(--warning)', 'var(--success)', 'var(--success)']

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser = { id: 1, name: formData.name, email: formData.email }
      const mockToken = 'mock-jwt-token-' + Date.now()
      
      login(mockToken, mockUser)
      navigate('/dashboard')
    } catch (err) {
      setError('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px' }}>
      <StarField />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass"
        style={{ padding: '48px', width: '100%', maxWidth: '450px', position: 'relative', zIndex: 1 }}
      >
        <div className="text-center mb-4">
          <Moon size={48} color="var(--accent)" style={{ marginBottom: '16px', filter: 'drop-shadow(0 0 10px rgba(233, 69, 96, 0.5))' }} />
          <h2>Create Account</h2>
          <p>Begin your journey into the world of dreams</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '12px 16px', background: 'rgba(255, 107, 107, 0.2)', borderRadius: '8px', marginBottom: '24px', color: 'var(--error)' }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder=" "
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <label className="form-label">Full Name</label>
          </div>

          <div className="form-group">
            <input
              type="email"
              className="form-input"
              placeholder=" "
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <label className="form-label">Email Address</label>
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder=" "
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <label className="form-label">Password</label>
            {formData.password && (
              <div style={{ marginTop: '8px' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                  {[1, 2, 3, 4].map(i => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: '4px',
                        borderRadius: '2px',
                        background: i <= passwordStrength ? strengthColors[passwordStrength - 1] : 'var(--glass-border)',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', color: passwordStrength > 0 ? strengthColors[passwordStrength - 1] : 'var(--text-secondary)' }}>
                  {passwordStrength > 0 ? strengthLabels[passwordStrength - 1] : 'Enter a password'}
                </span>
              </div>
            )}
          </div>

          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder=" "
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
            <label className="form-label">Confirm Password</label>
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? <Loader2 className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} /> : 'Create Account'}
          </button>
        </form>

        <div className="text-center mt-4">
          <p style={{ color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Sign in
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

// Dream Analysis Page
const AnalyzePage = () => {
  const navigate = useNavigate()
  const [dream, setDream] = useState('')
  const [date, setDate] = useState('')
  const [emotions, setEmotions] = useState([])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const emotionOptions = ['Happy', 'Scared', 'Anxious', 'Confused', 'Excited', 'Sad', 'Peaceful', 'Angry']

  const toggleEmotion = (emotion) => {
    setEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    )
  }

  const analyzeDream = async () => {
    if (!dream.trim()) return
    
    setLoading(true)
    setResult(null)

    try {
      // Simulated API call - replace with real backend
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock analysis result
      const mockResult = {
        id: Date.now(),
        dream,
        date: date || new Date().toISOString().split('T')[0],
        emotions,
        analysis: {
          scientific: {
            title: 'Scientific Interpretation',
            summary: 'Your dream appears to be related to processing daily experiences and emotions.',
            details: [
              {
                aspect: 'REM Sleep & Memory Consolidation',
                explanation: 'During REM sleep, your brain processes and consolidates memories from the day. This dream may represent your mind organizing recent experiences and integrating them with existing memories.'
              },
              {
                aspect: 'Freudian Analysis',
                explanation: 'According to Freudian theory, dreams are manifestations of unconscious desires and wishes. The symbols in your dream may represent repressed thoughts or unfulfilled desires.'
              },
              {
                aspect: 'Jungian Perspective',
                explanation: 'From a Jungian viewpoint, your dream likely contains archetypal symbols that represent universal human experiences and the collective unconscious.'
              },
              {
                aspect: 'Stress Manifestation',
                explanation: 'Dreams often reflect our daily stress and anxieties. The elements in your dream may be symbolic representations of real-life pressures you are experiencing.'
              }
            ],
            confidence: 85
          },
          astrological: {
            title: 'Astrological Interpretation',
            summary: 'Celestial influences at the time of your dream may provide additional insights.',
            details: [
              {
                aspect: 'Moon Phase Correlation',
                explanation: 'The moon\'s current phase influences our emotional state and dream intensity. A waxing moon often brings new beginnings, while a waning moon suggests completion and release.'
              },
              {
                aspect: 'Planetary Aspects',
                explanation: 'The positions of planets in your birth chart and their current transits may be activating certain areas of your psyche, manifesting in your dreams.'
              },
              {
                aspect: 'Zodiac Sign Influence',
                explanation: 'Your zodiac sign\'s elemental nature (fire, earth, air, water) can influence the themes and symbols that appear in your dreams.'
              },
              {
                aspect: 'Numerological Significance',
                explanation: 'Numbers appearing in your dream may hold special meaning based on their numerological value and significance in your personal chart.'
              }
            ],
            confidence: 72
          },
          health: {
            title: 'Health-Based Interpretation',
            summary: 'Physical factors can significantly influence dream content and intensity.',
            details: [
              {
                aspect: 'Sleep Quality Indicators',
                explanation: 'The clarity and vividness of your dream may reflect your sleep quality. Vivid dreams often occur during deeper sleep stages or when experiencing sleep disruptions.'
              },
              {
                aspect: 'Dietary Influences',
                explanation: 'What you ate before bed can affect your dreams. Heavy meals close to bedtime may lead to more intense or chaotic dream narratives.'
              },
              {
                aspect: 'Medication Effects',
                explanation: 'Certain medications, including antidepressants and sleep aids, are known to influence dream content and frequency. Consider any recent medication changes.'
              },
              {
                aspect: 'Stress-Related Manifestations',
                explanation: 'Elevated cortisol levels from chronic stress can lead to more frequent and intense dreams, often with anxiety-inducing themes.'
              }
            ],
            confidence: 78
          }
        },
        symbols: [
          { symbol: 'Water', meaning: 'Emotions, subconscious mind' },
          { symbol: 'Flight', meaning: 'Desire for freedom, ambition' },
          { symbol: 'Falling', meaning: 'Letting go, loss of control' }
        ],
        createdAt: new Date().toISOString()
      }
      
      setResult(mockResult)
      
      // Save to localStorage (in real app, save to backend)
      const history = JSON.parse(localStorage.getItem('dreamHistory') || '[]')
      history.unshift(mockResult)
      localStorage.setItem('dreamHistory', JSON.stringify(history))
      
    } catch (error) {
      console.error('Analysis error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
      <StarField />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <Brain size={48} color="var(--accent)" style={{ marginBottom: '16px' }} />
          <h2>Analyze Your Dream</h2>
          <p>Describe your dream in detail and discover its hidden meanings</p>
        </motion.div>

        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass"
            style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}
          >
            <div className="form-group">
              <textarea
                className="form-input"
                placeholder=" "
                value={dream}
                onChange={(e) => setDream(e.target.value)}
                style={{ minHeight: '200px' }}
                maxLength={5000}
              />
              <label className="form-label">Describe your dream...</label>
              <div style={{ textAlign: 'right', marginTop: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {dream.length}/5000 characters
              </div>
            </div>

            <div className="flex gap-3 mb-3" style={{ flexWrap: 'wrap' }}>
              <div style={{ flex: '1', minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Dream Date (Optional)</label>
                <input
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={{ padding: '12px 16px' }}
                />
              </div>
            </div>

            <div className="mb-4">
              <label style={{ display: 'block', marginBottom: '12px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                How did you feel during the dream? (Select all that apply)
              </label>
              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                {emotionOptions.map(emotion => (
                  <button
                    key={emotion}
                    type="button"
                    onClick={() => toggleEmotion(emotion)}
                    className={`tab ${emotions.includes(emotion) ? 'active' : ''}`}
                    style={{ padding: '8px 16px', fontSize: '0.875rem' }}
                  >
                    {emotion}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={analyzeDream}
              disabled={loading || !dream.trim()}
              className="btn btn-primary w-full"
              style={{ padding: '16px' }}
            >
              {loading ? (
                <>
                  <Loader2 className="spinner" style={{ width: '24px', height: '24px', borderWidth: '2px' }} />
                  Analyzing your dream...
                </>
              ) : (
                <>
                  <Eye size={20} />
                  Analyze Dream
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <AnalysisResult result={result} onNewAnalysis={() => setResult(null)} />
        )}
      </div>
    </div>
  )
}

// Analysis Result Component
const AnalysisResult = ({ result, onNewAnalysis }) => {
  const [activeTab, setActiveTab] = useState('scientific')

  const tabs = [
    { id: 'scientific', label: 'Scientific', icon: Brain },
    { id: 'astrological', label: 'Astrological', icon: Star },
    { id: 'health', label: 'Health', icon: Heart }
  ]

  const currentAnalysis = result.analysis[activeTab]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass" style={{ padding: '32px', marginBottom: '24px' }}>
        <div className="flex justify-between items-center mb-3" style={{ flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3>Your Dream Analysis</h3>
            <p style={{ fontSize: '0.875rem' }}>{result.date} • {result.emotions.length > 0 ? result.emotions.join(', ') : 'No emotions selected'}</p>
          </div>
          <button onClick={onNewAnalysis} className="btn btn-secondary">
            <Eye size={16} /> New Analysis
          </button>
        </div>
        
        <div style={{ padding: '16px', background: 'var(--glass-bg)', borderRadius: '12px', marginBottom: '24px' }}>
          <p style={{ fontStyle: 'italic', color: 'var(--text-primary)' }}>"{result.dream.substring(0, 200)}{result.dream.length > 200 ? '...' : ''}"</p>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={16} style={{ marginRight: '8px' }} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Analysis Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <h3>{currentAnalysis.title}</h3>
                <span className="badge badge-success">
                  {currentAnalysis.confidence}% confidence
                </span>
              </div>
              <p>{currentAnalysis.summary}</p>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              {currentAnalysis.details.map((detail, i) => (
                <div
                  key={i}
                  className="card"
                  style={{ padding: '20px' }}
                >
                  <h4 style={{ marginBottom: '8px', color: 'var(--accent)' }}>{detail.aspect}</h4>
                  <p style={{ fontSize: '0.95rem' }}>{detail.explanation}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Symbols Section */}
      <div className="glass" style={{ padding: '32px', marginBottom: '24px' }}>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={24} color="var(--accent)" />
          <h3>Key Dream Symbols</h3>
        </div>
        <div className="flex gap-3" style={{ flexWrap: 'wrap' }}>
          {result.symbols.map((item, i) => (
            <div
              key={i}
              className="card"
              style={{ padding: '16px 24px', textAlign: 'center' }}
            >
              <div style={{ fontWeight: 600, color: 'var(--accent)', marginBottom: '4px' }}>{item.symbol}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3" style={{ justifyContent: 'center' }}>
        <button 
          className="btn btn-secondary"
          onClick={() => {
            const shareText = `My Dream Analysis: "${result.dream}"\n\nInterpretation: ${result.analysis.scientific.summary}\n\nAnalyzed with Dream Analyzer`
            if (navigator.share) {
              navigator.share({ title: 'Dream Analysis', text: shareText })
            } else {
              navigator.clipboard.writeText(shareText)
              alert('Analysis copied to clipboard!')
            }
          }}
        >
          <Share2 size={16} /> Share
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => {
            const content = `
DREAM ANALYSIS REPORT
=====================
Date: ${result.date}
Dream: "${result.dream}"

SCIENTIFIC INTERPRETATION
${result.analysis.scientific.summary}

Key Points:
${result.analysis.scientific.details.map(d => `- ${d.aspect}: ${d.explanation}`).join('\n')}

ASTROLOGICAL INTERPRETATION
${result.analysis.astrological.summary}

Key Points:
${result.analysis.astrological.details.map(d => `- ${d.aspect}: ${d.explanation}`).join('\n')}

HEALTH-BASED INTERPRETATION
${result.analysis.health.summary}

Key Points:
${result.analysis.health.details.map(d => `- ${d.aspect}: ${d.explanation}`).join('\n')}

KEY DREAM SYMBOLS
${Object.entries(analysis.symbols).map(([symbol, meaning]) => `${symbol}: ${meaning}`).join('\n')}

---
Generated by Dream Analyzer
            `.trim()
            
            const blob = new Blob([content], { type: 'text/plain' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `dream-analysis-${new Date().toISOString().split('T')[0]}.txt`
            a.click()
            URL.revokeObjectURL(url)
          }}
        >
          <Download size={16} /> Export PDF
        </button>
      </div>
    </motion.div>
  )
}

// Dashboard Page
const DashboardPage = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [history, setHistory] = useState([])
  const [selectedDream, setSelectedDream] = useState(null)

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('dreamHistory') || '[]')
    setHistory(savedHistory)
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
      <StarField />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-5"
          style={{ flexWrap: 'wrap', gap: '16px' }}
        >
          <div>
            <h2>Welcome back, {user?.name || 'Dreamer'}!</h2>
            <p>Explore your dream history and insights</p>
          </div>
          <button onClick={() => navigate('/analyze')} className="btn btn-primary">
            <Eye size={16} /> New Analysis
          </button>
        </motion.div>

        {/* Stats Cards */}
        <div className="flex gap-3 mb-5" style={{ flexWrap: 'wrap' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass card"
            style={{ flex: '1', minWidth: '200px', padding: '24px', textAlign: 'center' }}
          >
            <History size={32} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{history.length}</div>
            <div style={{ color: 'var(--text-secondary)' }}>Dreams Analyzed</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass card"
            style={{ flex: '1', minWidth: '200px', padding: '24px', textAlign: 'center' }}
          >
            <BookOpen size={32} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              {history.reduce((acc, h) => acc + (h.analysis?.scientific?.details?.length || 0), 0)}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>Insights Gained</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass card"
            style={{ flex: '1', minWidth: '200px', padding: '24px', textAlign: 'center' }}
          >
            <Sparkles size={32} color="var(--accent)" style={{ marginBottom: '12px' }} />
            <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
              {history.reduce((acc, h) => acc + (h.symbols?.length || 0), 0)}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>Symbols Discovered</div>
          </motion.div>
        </div>

        {/* Dream History */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass"
          style={{ padding: '32px' }}
        >
          <h3 className="mb-3">Recent Dreams</h3>
          
          {history.length === 0 ? (
            <div className="text-center" style={{ padding: '60px 20px' }}>
              <Moon size={64} color="var(--text-secondary)" style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p style={{ marginBottom: '24px' }}>You haven't analyzed any dreams yet</p>
              <button onClick={() => navigate('/analyze')} className="btn btn-primary">
                Analyze Your First Dream
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '16px' }}>
              {history.map((item, i) => (
                <motion.div
                  key={item.id || i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card"
                  style={{ padding: '20px', cursor: 'pointer' }}
                  onClick={() => setSelectedDream(item)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex justify-between items-start" style={{ flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ flex: '1', minWidth: '200px' }}>
                      <p style={{ fontSize: '0.95rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                        "{item.dream.substring(0, 100)}{item.dream.length > 100 ? '...' : ''}"
                      </p>
                      <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {formatDate(item.createdAt)}
                        </span>
                        {item.emotions?.length > 0 && (
                          <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>
                            {item.emotions[0]}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="badge badge-success">Scientific</span>
                      <span className="badge badge-warning">Astrological</span>
                      <span className="badge badge-error">Health</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Selected Dream Modal */}
        <AnimatePresence>
          {selectedDream && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                zIndex: 2000
              }}
              onClick={() => setSelectedDream(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass"
                style={{ padding: '32px', maxWidth: '800px', width: '100%', maxHeight: '80vh', overflow: 'auto' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-3">
                  <h3>Dream Analysis</h3>
                  <button className="btn btn-ghost" onClick={() => setSelectedDream(null)}>
                    <X size={24} />
                  </button>
                </div>
                <AnalysisResult result={selectedDream} onNewAnalysis={() => setSelectedDream(null)} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// About Page
const AboutPage = () => {
  const navigate = useNavigate()

  return (
    <div style={{ position: 'relative', minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
      <StarField />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <Sparkles size={48} color="var(--accent)" style={{ marginBottom: '16px' }} />
          <h2>About Dream Analyzer</h2>
          <p style={{ maxWidth: '600px', margin: '16px auto 0' }}>
            Discover the science, astrology, and health behind your dreams
          </p>
        </motion.div>

        <div className="glass" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
          <h3 className="mb-3">Our Mission</h3>
          <p className="mb-4">
            Dream Analyzer was created to help people understand the hidden meanings behind their dreams. 
            We combine cutting-edge AI technology with ancient wisdom to provide comprehensive dream interpretations.
          </p>

          <h3 className="mb-3">How It Works</h3>
          <div className="mb-4">
            <p className="mb-2"><strong style={{ color: 'var(--accent)' }}>1. Scientific Analysis:</strong> We use psychological theories from Freud, Jung, and modern neuroscience to interpret your dreams.</p>
            <p className="mb-2"><strong style={{ color: 'var(--accent)' }}>2. Astrological Insights:</strong> We correlate your dreams with celestial events, moon phases, and planetary positions.</p>
            <p className="mb-2"><strong style={{ color: 'var(--accent)' }}>3. Health Correlations:</strong> We analyze how your physical health, diet, and lifestyle may be influencing your dreams.</p>
          </div>

          <h3 className="mb-3">Technology Stack</h3>
          <p className="mb-4">
            This application is built with React.js for the frontend, featuring modern animations, 
            responsive design, and a beautiful dream-themed UI. The backend can be integrated with 
            AI services for advanced dream analysis.
          </p>

          <div className="text-center mt-5">
            <button onClick={() => navigate('/register')} className="btn btn-primary">
              Get Started <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/analyze" element={
              <ProtectedRoute>
                <AnalyzePage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </AuthProvider>
  )
}

export default App