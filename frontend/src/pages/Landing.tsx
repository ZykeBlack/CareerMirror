import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ChevronRight, LogIn, Search, CheckCircle, Upload, Zap } from 'lucide-react';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col relative overflow-x-hidden">
      {/* Background gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Navigation Bar */}
      <nav className="sticky top-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-electricCyan to-vibrantMagenta flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.4)]">
              <Search className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Career Mirror</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How it Works</button>
            <button onClick={() => scrollToSection('reviews')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Reviews</button>
            <button onClick={() => scrollToSection('about-us')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">About Us</button>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              <LogIn className="w-4 h-4" /> Login
            </button>
            <button 
              onClick={() => navigate('/onboarding')}
              className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center">
        {/* Hero Section */}
        <motion.section 
          id="hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl w-full z-10 flex flex-col items-center text-center mt-24 mb-32 px-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
            <Activity className="w-4 h-4 text-electricCyan" />
            <span className="text-sm font-medium tracking-wide text-gray-300 uppercase">Career Intelligence Platform</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Degrees tell them what you <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">studied.</span><br/>
            We show them what you can <span className="text-transparent bg-clip-text bg-gradient-to-r from-electricCyan to-vibrantMagenta neon-text-cyan">actually do.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-12 leading-relaxed font-light">
            Stop getting rejected because of a perceived "skills gap." Our AI engine reverse-engineers the profiles of top professionals in your target designation and builds a dynamic Evidence Hub that proves your capability.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/onboarding')}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold text-lg overflow-hidden transition-all hover:neon-glow shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <span>Build Your Evidence Hub</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('how-it-works')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-semibold text-lg transition-all hover:bg-white/5"
            >
              <span>See How it Works</span>
            </motion.button>
          </div>
        </motion.section>

        {/* How it Works Section */}
        <section id="how-it-works" className="w-full bg-black/40 border-y border-white/5 py-24 z-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">The Mirror Methodology</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">We bridge the gap between your raw potential and employer expectations using a proprietary 3-step audit.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />
              
              <div className="bg-gray-950 border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center relative">
                <div className="w-16 h-16 rounded-full bg-gray-900 border border-white/20 flex items-center justify-center mb-6 shadow-xl">
                  <Upload className="w-8 h-8 text-electricCyan" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Consolidate Assets</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Paste links to your GitHub, Behance, Notion, or LinkedIn. Our engine acts as a universal intake funnel for your diverse experiences.</p>
              </div>

              <div className="bg-gray-950 border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center relative">
                <div className="w-16 h-16 rounded-full bg-gray-900 border border-vibrantMagenta/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,0,255,0.2)]">
                  <Zap className="w-8 h-8 text-vibrantMagenta" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Semantic Translation</h3>
                <p className="text-gray-400 text-sm leading-relaxed">We extract your raw inputs (e.g., 'Debate Club') and translate them into the corporate terminology employers search for (e.g., 'High-Stakes Communication').</p>
              </div>

              <div className="bg-gray-950 border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center relative">
                <div className="w-16 h-16 rounded-full bg-gray-900 border border-electricCyan/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,242,255,0.2)]">
                  <CheckCircle className="w-8 h-8 text-electricCyan" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Reality Audit</h3>
                <p className="text-gray-400 text-sm leading-relaxed">We compare your distilled profile against current top performers in your target role, pinpointing the exact missing links keeping you from getting hired.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Wall of Proof Section */}
        <section id="reviews" className="w-full py-24 z-10 px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">The Wall of Proof</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">See how multi-disciplinary candidates used Career Mirror to bypass the ATS and land targeted roles.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glassmorphism p-8 rounded-2xl border-t-4 border-t-electricCyan hover:-translate-y-2 transition-transform duration-300">
                <p className="text-gray-300 mb-6 font-light leading-relaxed text-sm">"Transitioning into tech marketing was brutal with zero agency experience. The Reality Audit semantic engine successfully translated my debate credentials into the exact 'High-Stakes Communication' framework my target employers demanded. Secured a Senior role in 14 days."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-electricCyan/20 rounded-full flex items-center justify-center font-bold text-electricCyan">SJ</div>
                  <div>
                    <h4 className="font-bold text-white tracking-wide">Sarah J.</h4>
                    <p className="text-xs text-electricCyan/80 font-mono mt-1">Senior Marketing Strategist</p>
                  </div>
                </div>
              </div>
              
              <div className="glassmorphism p-8 rounded-2xl border-t-4 border-t-vibrantMagenta hover:-translate-y-2 transition-transform duration-300">
                <p className="text-gray-300 mb-6 font-light leading-relaxed text-sm">"Top-tier Architecture firms automatically filtered my portfolio because it lacked Revit certifications. The AI engine ingested my Rhino 3D models and mapped the underlying spatial logic directly to their technical requirements. It bypassed the ATS entirely."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-vibrantMagenta/20 rounded-full flex items-center justify-center font-bold text-vibrantMagenta">DL</div>
                  <div>
                    <h4 className="font-bold text-white tracking-wide">David L.</h4>
                    <p className="text-xs text-vibrantMagenta/80 font-mono mt-1">Lead Architectural Designer</p>
                  </div>
                </div>
              </div>
              
              <div className="glassmorphism p-8 rounded-2xl border-t-4 border-t-purple-500 hover:-translate-y-2 transition-transform duration-300">
                <p className="text-gray-300 mb-6 font-light leading-relaxed text-sm">"Without traditional software engineering internships, robotics companies ignored me. The Live Portfolio dynamically pulled my niche GitHub repos and framed them against enterprise autonomous systems architecture. I received three competing offers."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center font-bold text-purple-400">MK</div>
                  <div>
                    <h4 className="font-bold text-white tracking-wide">Maya K.</h4>
                    <p className="text-xs text-purple-400/80 font-mono mt-1">Autonomous Systems Engineer</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Us Section */}
        <section id="about-us" className="w-full bg-white/5 border-t border-white/10 py-24 z-10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-8">
              <span className="text-2xl font-bold text-white tracking-widest">CH</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Engineered by Team Chitti</h2>
            <p className="text-xl text-gray-400 leading-relaxed font-light mb-8">
              We are a collective of developers and designers who experienced the "Fresh Graduate Reality Gap" firsthand. We realized the modern hiring system doesn't measure capability; it measures vocabulary.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed font-light">
              We built Career Mirror to act as the ultimate translation layer—taking your raw, multi-disciplinary potential and framing it exactly how the industry needs to see it. 
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-gray-950 border-t border-white/10 py-8 z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Search className="text-electricCyan w-5 h-5" />
            <span className="font-bold text-white tracking-wide">Career Mirror</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 Team Chitti. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
