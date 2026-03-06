// app/page.jsx - Clean Redesigned Home Page
"use client";
import Link from "next/link";
import { 
  TrendingUp, 
  Pill, 
  Apple, 
  Activity,
  Shield,
  Users,
  Brain,
  Heart,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Calendar,
  Target,
  BarChart3
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Activity size={20} />,
      title: "Real-time Monitoring",
      description: "Track symptoms, medication intake, and B12 levels with live updates.",
      color: "var(--primary)"
    },
    {
      icon: <Pill size={20} />,
      title: "Medication Tracker",
      description: "Log doses, set reminders, and maintain treatment history.",
      color: "var(--secondary)"
    },
    {
      icon: <Apple size={20} />,
      title: "Diet Analysis",
      description: "Monitor B12 intake from foods with detailed nutrient breakdown.",
      color: "var(--accent)"
    },
    {
      icon: <TrendingUp size={20} />,
      title: "Progress Insights",
      description: "Visualize trends and patterns with interactive charts.",
      color: "#f59e0b"
    },
    {
      icon: <Shield size={20} />,
      title: "Secure & Private",
      description: "Your health data is encrypted with enterprise-grade security.",
      color: "#10b981"
    },
    {
      icon: <Users size={20} />,
      title: "Clinician Support",
      description: "Share insights with healthcare providers for better treatment.",
      color: "#8b5cf6"
    }
  ];

  const modules = [
    {
      title: "Symptoms Dashboard",
      description: "Track and analyze symptom severity with visual trends",
      icon: <Brain size={20} />,
      link: "/symptoms",
      stats: "500+ tracked symptoms"
    },
    {
      title: "Medication Manager",
      description: "Complete medication tracking with dosage and timing",
      icon: <Pill size={20} />,
      link: "/medications",
      stats: "98% adherence rate"
    },
    {
      title: "Diet & Nutrition",
      description: "Monitor B12 intake and dietary patterns",
      icon: <Apple size={20} />,
      link: "/diet",
      stats: "50+ food sources"
    }
  ];

  const benefits = [
    "Personalized B12 tracking",
    "Automated reminders",
    "Detailed analytics",
    "Clinician reports",
    "Secure data storage",
    "24/7 access"
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Personal Vitamin B12 Monitoring</span>
            </div>
            
            <h1 className="hero-title">
              Take Control of Your
              <span className="text-gradient"> Vitamin B12</span>
              Health Journey
            </h1>
            
            <p className="hero-description">
              Track symptoms, medications, and diet in one unified platform. 
              Get actionable insights and personalized recommendations for 
              optimal B12 management.
            </p>
            
            <div className="hero-actions">
              <Link href="/register" className="btn btn-primary btn-large">
                <span>Start Free Trial</span>
                <ArrowRight size={20} />
              </Link>
              
              <Link href="/dashboard/demo" className="btn btn-outline btn-large">
                <span>View Live Demo</span>
              </Link>
            </div>
            
            <div className="hero-benefits">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <CheckCircle size={16} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">1,000+</div>
              <div className="stat-label">Active Users</div>
              <div className="stat-trend positive">
                <TrendingUp size={14} />
                <span>Growing community</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction Rate</div>
              <div className="stat-trend positive">
                <Heart size={14} />
                <span>User approved</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Health Tracking</div>
              <div className="stat-trend positive">
                <Activity size={14} />
                <span>Always available</span>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">40%</div>
              <div className="stat-label">Symptom Reduction</div>
              <div className="stat-trend positive">
                <Target size={14} />
                <span>Average improvement</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Comprehensive B12 Management</h2>
            <p className="section-subtitle">
              Everything you need to monitor and optimize your Vitamin B12 levels
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-wrapper">
                  <div 
                    className="feature-icon"
                    style={{ color: feature.color }}
                  >
                    {feature.icon}
                  </div>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="modules-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Specialized Health Modules</h2>
            <p className="section-subtitle">
              Dedicated tools for each aspect of your B12 management
            </p>
          </div>
          
          <div className="modules-grid">
            {modules.map((module, index) => (
              <div key={index} className="module-card">
                <div className="module-icon">
                  {module.icon}
                </div>
                <div className="module-content">
                  <div className="module-header">
                    <h3 className="module-title">{module.title}</h3>
                    <span className="module-stats">{module.stats}</span>
                  </div>
                  <p className="module-description">{module.description}</p>
                  <Link href={module.link} className="module-link">
                    Explore Module
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <Heart size={32} className="cta-icon" />
              <h2 className="cta-title">Ready to Transform Your B12 Management?</h2>
              <p className="cta-description">
                Join thousands of users who have improved their B12 health with our platform.
                Start your journey today.
              </p>
              <div className="cta-actions">
                <Link href="/register" className="btn btn-primary btn-large">
                  Get Started Free
                </Link>
                <Link href="/login" className="btn btn-ghost">
                  Sign In to Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home-container {
          --primary: #2563eb;
          --primary-light: #dbeafe;
          --secondary: #10b981;
          --accent: #8b5cf6;
          --background: #ffffff;
          --surface: #f8fafc;
          --border: #e2e8f0;
          --text-primary: #1e293b;
          --text-secondary: #64748b;
          --text-muted: #94a3b8;
          --radius-sm: 0.375rem;
          --radius-md: 0.5rem;
          --radius-lg: 0.75rem;
          --radius-xl: 1rem;
          --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          --transition: all 0.2s ease;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        /* Typography */
        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
          max-width: 800px;
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.25rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          max-width: 600px;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1rem;
          text-align: center;
        }

        .section-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Buttons */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 0.75rem 2rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          transition: var(--transition);
          cursor: pointer;
          border: 2px solid transparent;
          white-space: nowrap;
        }

        .btn-large {
          padding: 1rem 2.5rem;
          font-size: 1.125rem;
          min-height: 56px;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
        }

        .btn-primary:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-outline {
          background: transparent;
          color: var(--text-primary);
          border-color: var(--border);
        }

        .btn-outline:hover {
          background: var(--surface);
          border-color: var(--primary-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-ghost {
          background: transparent;
          color: var(--text-primary);
        }

        .btn-ghost:hover {
          background: var(--surface);
        }

        /* Hero Section */
        .hero-section {
          padding: 8rem 0 6rem;
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 400px;
          background: linear-gradient(180deg, rgba(37, 99, 235, 0.03) 0%, transparent 100%);
          pointer-events: none;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.25rem;
          background: var(--primary-light);
          color: var(--primary);
          border-radius: 100px;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 2rem;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
          margin: 3rem 0;
          flex-wrap: wrap;
          justify-content: center;
        }

        .hero-benefits {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          max-width: 600px;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          background: var(--surface);
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          transition: var(--transition);
        }

        .benefit-item:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-sm);
        }

        .benefit-item svg {
          color: var(--secondary);
          flex-shrink: 0;
        }

        /* Stats Section */
        .stats-section {
          padding: 4rem 0;
          background: white;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .stat-card {
          text-align: center;
          padding: 2rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          transition: var(--transition);
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .stat-label {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .stat-trend {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--secondary);
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .stat-trend svg {
          flex-shrink: 0;
        }

        /* Features Section */
        .features-section {
          padding: 6rem 0;
          background: var(--surface);
        }

        .section-header {
          margin-bottom: 4rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          padding: 2.5rem;
          background: white;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          transition: var(--transition);
        }

        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary-light);
        }

        .feature-icon-wrapper {
          margin-bottom: 1.5rem;
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
          background: var(--surface);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.1);
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }

        .feature-description {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* Modules Section */
        .modules-section {
          padding: 6rem 0;
          background: white;
        }

        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .module-card {
          display: flex;
          gap: 1.5rem;
          padding: 2.5rem;
          background: var(--surface);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          transition: var(--transition);
        }

        .module-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary-light);
        }

        .module-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-lg);
          background: var(--primary-light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: var(--transition);
        }

        .module-card:hover .module-icon {
          transform: rotate(5deg);
        }

        .module-content {
          flex: 1;
        }

        .module-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.75rem;
        }

        .module-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .module-stats {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--secondary);
          background: rgba(16, 185, 129, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 100px;
          white-space: nowrap;
        }

        .module-description {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .module-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--primary);
          text-decoration: none;
          transition: var(--transition);
        }

        .module-link:hover {
          gap: 0.75rem;
        }

        /* CTA Section */
        .cta-section {
          padding: 6rem 0;
          background: var(--surface);
        }

        .cta-card {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: var(--radius-xl);
          padding: 4rem;
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .cta-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at top right, rgba(255,255,255,0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .cta-content {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-icon {
          margin: 0 auto 1.5rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .cta-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: white;
        }

        .cta-description {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .cta-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-section {
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-description {
            font-size: 1.125rem;
          }

          .hero-actions {
            flex-direction: column;
            width: 100%;
            max-width: 400px;
          }

          .hero-actions .btn {
            width: 100%;
            justify-content: center;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .section-title {
            font-size: 2rem;
          }

          .features-grid,
          .modules-grid {
            grid-template-columns: 1fr;
          }

          .cta-card {
            padding: 3rem 1.5rem;
          }

          .cta-title {
            font-size: 2rem;
          }

          .cta-actions {
            flex-direction: column;
          }

          .cta-actions .btn {
            width: 100%;
            max-width: 300px;
            margin: 0 auto;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .hero-badge {
            font-size: 0.75rem;
            padding: 0.375rem 1rem;
          }

          .hero-benefits {
            gap: 0.5rem;
          }

          .benefit-item {
            font-size: 0.75rem;
            padding: 0.5rem 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stat-number {
            font-size: 2.5rem;
          }

          .module-card {
            flex-direction: column;
            text-align: center;
          }

          .module-header {
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}