import React from "react";
import { Mail, Github, Linkedin, MapPin, Send, Zap, Rocket, Star, Code2 } from "lucide-react";

export default function Portfolio() {
  const skills = [
    "Next.js 14", "TypeScript", "Tailwind CSS", "React.js", "Shopify Plus", 
    "Liquid", "Figma", "UI/UX Architecture", "SEO Master", "Node.js",
    "Headless CMS", "Framer Motion", "JavaScript ES6+", "GraphQL", "Rest APIs",
    "Web Vitals", "Git/GitHub", "Vercel Deploy", "Firebase", "MongoDB"
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap');

        :root {
          --bg-black: #050505;
          --accent-purple: #9333ea;
          --accent-cyan: #06b6d4;
          --accent-pink: #ec4899;
          --text-gray: #cbd5e1;
          /* Explicit Gradients for Buttons */
          --grad-primary: linear-gradient(135deg, #ec4899 0%, #9333ea 50%, #06b6d4 100%);
        }

        body {
          background-color: var(--bg-black);
          color: white;
          font-family: 'Plus Jakarta Sans', sans-serif;
          margin: 0;
          scroll-behavior: smooth;
        }

        /* MASSIVE GRADIENT HEADINGS */
        .big-heading {
          background: var(--grad-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
          font-size: 80px; 
          letter-spacing: -3px;
          margin-bottom: 40px;
          text-transform: uppercase;
          line-height: 1.1;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          padding: 25px 8%;
          align-items: center;
          background: rgba(5,5,5,0.95);
          backdrop-filter: blur(20px);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 2px solid rgba(255,255,255,0.1);
        }

        .hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 100px 20px;
          text-align: center;
        }

        /* PROFILE CIRCLE */
        .img-circle {
          width: 300px;
          height: 300px;
          border-radius: 50%;
          padding: 12px;
          background: var(--grad-primary);
          box-shadow: 0 0 100px rgba(236, 72, 153, 0.3);
          margin-bottom: 40px;
        }

        .img-circle img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 8px solid var(--bg-black);
        }

        /* COLORFUL RECTANGULAR BUTTONS */
        .btn-box-colorful {
          background: var(--grad-primary) !important; /* Forces the color to show */
          color: white !important;
          padding: 25px 65px;
          border-radius: 12px;
          border: none;
          font-weight: 900;
          font-size: 22px;
          cursor: pointer;
          transition: all 0.4s ease;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 15px;
          box-shadow: 0 10px 30px rgba(147, 51, 234, 0.4);
        }

        .btn-box-colorful:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 50px rgba(6, 182, 212, 0.6);
          filter: brightness(1.2);
        }

        .section-container {
          max-width: 1200px;
          margin: 100px auto;
          padding: 100px 60px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 40px;
        }

        /* SKILLS BOXES */
        .tech-box {
          background: linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1));
          padding: 20px;
          border-radius: 15px;
          border: 2px solid rgba(255,255,255,0.1);
          font-weight: 800;
          font-size: 18px;
          text-align: center;
          transition: 0.3s;
        }

        .tech-box:hover {
          border-color: var(--accent-cyan);
          background: var(--grad-primary);
          color: black;
          transform: scale(1.1);
        }
      `}</style>

      <div>
        <nav className="navbar">
          <div className="big-heading" style={{fontSize: '32px', margin:0}}>ALISHBA<span>.</span></div>
          <div style={{display:'flex', gap:'40px'}}>
            <a href="#about" style={{color:'white', textDecoration:'none', fontWeight:'800'}}>ABOUT</a>
            <a href="#skills" style={{color:'white', textDecoration:'none', fontWeight:'800'}}>EXPERTISE</a>
            <a href="#contact" style={{color:'white', textDecoration:'none', fontWeight:'800'}}>CONTACT</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero">
          <div className="img-circle">
            <img src="/af.jpg" alt="Alishba Fatima" />
          </div>
          <h1 className="big-heading">Alishba Fatima</h1>
          <p style={{color: 'var(--text-gray)', fontSize: '28px', fontWeight:'700', marginBottom:'40px'}}>
            High-End Developer from **Bhowana**
          </p>
          
          <div style={{display:'flex', gap:'30px', marginBottom:'50px'}}>
             <div style={{display:'flex', alignItems:'center', gap:'10px', fontSize:'22px', fontWeight:'900', color: 'var(--accent-cyan)'}}>
               <Zap size={28} fill="currentColor"/> VERCEL
             </div>
             <Github size={32} />
             <Linkedin size={32} />
          </div>

          <button className="btn-box-colorful">
            Get Started <Rocket size={26}/>
          </button>
        </section>

        {/* About Section - MASSIVE */}
        <section id="about" className="section-container">
          <h2 className="big-heading">About Me</h2>
          <div style={{display:'grid', gridTemplateColumns:'1fr 0.8fr', gap:'60px'}}>
            <p style={{fontSize: '26px', lineHeight: '1.6', color: 'var(--text-gray)', fontWeight:'600'}}>
              Main **Alishba Fatima** hoon—**Bhowana** se ek Senior Developer. 
              Mera maqsad sirf websites banana nahi, balki unhein digital masterpieces mein badalna hai. 
              Maine premium e-commerce aur modern business solutions par focus kiya hai.
            </p>
            <div style={{display:'grid', gap:'20px'}}>
               <div style={{padding:'30px', background:'rgba(255,255,255,0.05)', borderRadius:'20px', border:'2px solid var(--accent-pink)'}}>
                  <Star size={30} color="var(--accent-pink)" fill="var(--accent-pink)"/>
                  <h3 style={{fontSize:'26px'}}>UX Philosophy</h3>
               </div>
               <div style={{padding:'30px', background:'rgba(255,255,255,0.05)', borderRadius:'20px', border:'2px solid var(--accent-cyan)'}}>
                  <Code2 size={30} color="var(--accent-cyan)"/>
                  <h3 style={{fontSize:'26px'}}>Scalable Code</h3>
               </div>
            </div>
          </div>
        </section>

        {/* Modern Tech Stack - BIG BOXES */}
        <section id="skills" className="section-container">
          <h2 className="big-heading">Modern Tech Stack</h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'25px'}}>
            {skills.map(s => (
              <div key={s} className="tech-box">
                {s}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-container" style={{textAlign:'center'}}>
          <h2 className="big-heading">Let's Talk</h2>
          <p style={{fontSize:'24px', color:'var(--text-gray)', marginBottom:'60px'}}>
            Premium solutions delivered from **Bhowana** to the World.
          </p>
          
          <div style={{marginBottom:'60px'}}>
             <div style={{fontSize:'32px', fontWeight:'900', marginBottom:'15px'}}><Mail size={32} style={{verticalAlign:'middle'}}/> alishba.dev@gmail.com</div>
             <div style={{fontSize:'24px', color:'var(--accent-cyan)', fontWeight:'700'}}><MapPin size={28} style={{verticalAlign:'middle'}}/> Bhowana, Pakistan</div>
          </div>

          <button className="btn-box-colorful" style={{width:'400px', justifyContent:'center'}}>
            Send Message <Send size={26}/>
          </button>
        </section>

        <footer style={{padding:'80px', textAlign:'center', color:'rgba(255,255,255,0.3)', fontWeight:'900', fontSize:'18px'}}>
          ALISHBA FATIMA // 2026 // BHOWANA
        </footer>
      </div>
    </>
  );
}