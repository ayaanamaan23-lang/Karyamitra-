import { motion } from 'motion/react';
import { Send, Zap, Clock, TrendingUp, MessageCircle, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFBF4] text-neutral-900 font-sans selection:bg-neutral-300">
      {/* Navbar */}
      <nav className="fixed top-0 w-full border-b border-neutral-200 bg-[#FCFBF4]/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 font-bold text-3xl tracking-tight font-serif text-black">
            Kāryamitra
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-neutral-600 uppercase tracking-wider">
            <a href="#home" className="hover:text-black transition-colors">Home</a>
            <a href="#services" className="hover:text-black transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-black transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>
          <a href="#contact" className="px-7 py-2.5 bg-black text-[#FCFBF4] font-semibold text-sm rounded-full hover:bg-neutral-800 transition-colors">
            Hire Us
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="pt-48 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-black font-serif"
          >
            Elevate your content with <br/>
            <span className="relative inline-block mt-2">
              <span className="relative z-10">Top-Tier Editors</span>
              <span className="absolute bottom-2 left-0 w-full h-5 bg-[#E8E3D2] -z-10"></span>
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Kāryamitra Agency brings you the best video editing talent. From cinematic long-form cuts to viral short-form reels, we've got you covered.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a href="#portfolio" className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium bg-black text-[#FCFBF4] rounded-full hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
              View Our Work
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-black text-white border-y border-neutral-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-neutral-800">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-4xl md:text-5xl font-bold font-serif mb-2 text-[#E8E3D2]">50+</h3>
            <p className="text-neutral-400 text-sm tracking-wider uppercase">Happy Clients</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="text-4xl md:text-5xl font-bold font-serif mb-2 text-[#E8E3D2]">10M+</h3>
            <p className="text-neutral-400 text-sm tracking-wider uppercase">Views Generated</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="text-4xl md:text-5xl font-bold font-serif mb-2 text-[#E8E3D2]">24h</h3>
            <p className="text-neutral-400 text-sm tracking-wider uppercase">Avg. Turnaround</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h3 className="text-4xl md:text-5xl font-bold font-serif mb-2 text-[#E8E3D2]">4K</h3>
            <p className="text-neutral-400 text-sm tracking-wider uppercase">Export Quality</p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="services" className="py-24 px-6 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 font-serif text-black">Why Choose Kāryamitra?</h2>
            <p className="text-neutral-600 text-lg">We don't just cut clips together. We craft stories that hold attention and build your brand.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#FCFBF4] p-8 rounded-3xl border border-neutral-200"
            >
              <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mb-6 text-[#FCFBF4]">
                <TrendingUp className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">High Retention</h3>
              <p className="text-neutral-600 leading-relaxed">Our edits are psychologically paced to keep viewers hooked from the first second to the last.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#FCFBF4] p-8 rounded-3xl border border-neutral-200"
            >
              <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mb-6 text-[#FCFBF4]">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">Fast Turnaround</h3>
              <p className="text-neutral-600 leading-relaxed">We respect your content calendar. Get consistent, high-quality deliveries without missing deadlines.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#FCFBF4] p-8 rounded-3xl border border-neutral-200"
            >
              <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center mb-6 text-[#FCFBF4]">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">Viral Hooks</h3>
              <p className="text-neutral-600 leading-relaxed">We specialize in scroll-stopping intros and visual storytelling that make your content pop across algorithms.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-[#FCFBF4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 font-serif text-black">How We Work</h2>
            <p className="text-neutral-600 text-lg">A seamless process designed to save your time and deliver exceptional results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-neutral-300 -translate-y-1/2 z-0"></div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[2rem] border border-neutral-200 text-center relative z-10 shadow-sm"
            >
              <div className="w-16 h-16 bg-black text-[#FCFBF4] rounded-full flex items-center justify-center text-2xl font-bold font-serif mx-auto mb-6">1</div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">Share Footage</h3>
              <p className="text-neutral-600">Drop your raw video files in our secure Google Drive folder along with any specific instructions.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-[2rem] border border-neutral-200 text-center relative z-10 shadow-sm"
            >
              <div className="w-16 h-16 bg-black text-[#FCFBF4] rounded-full flex items-center justify-center text-2xl font-bold font-serif mx-auto mb-6">2</div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">We Edit</h3>
              <p className="text-neutral-600">Our team adds motion graphics, sound design, color grading, and viral hooks to your content.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-[2rem] border border-neutral-200 text-center relative z-10 shadow-sm"
            >
              <div className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center text-2xl font-bold font-serif mx-auto mb-6">3</div>
              <h3 className="text-2xl font-bold mb-3 text-black font-serif">Review & Post</h3>
              <p className="text-neutral-600">Receive your polished video within 24-48 hours. Review, download, and watch your views grow.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 font-serif text-black">Our Portfolio</h2>
            <p className="text-neutral-600 text-lg">
              Check out the high-quality edits delivered by our team. Watch directly below without leaving the page.
            </p>
          </div>

          {/* Long Form Videos */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-10">
              <h3 className="text-2xl font-bold font-serif text-black">YouTube & Ads</h3>
              <div className="h-px bg-neutral-200 flex-grow"></div>
              <span className="bg-neutral-100 text-neutral-600 px-3 py-1 text-xs rounded-full font-sans tracking-widest uppercase font-semibold">Long-Form</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Horizontal Video 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-video w-full bg-neutral-100">
                  <iframe 
                    src="https://www.youtube.com/embed/oMa2YuA-HHA" 
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-black font-serif">Cinematic Vlogs & Docs</h3>
                  <p className="text-neutral-600 leading-relaxed">Smooth transitions, professional color grading, and perfect audio mixing for longer, engaging YouTube videos.</p>
                </div>
              </motion.div>

              {/* Horizontal Video 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-video w-full bg-neutral-100">
                  <iframe 
                    src="https://www.youtube.com/embed/AJJgG70U4gQ" 
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-black font-serif">Brand Commercials</h3>
                  <p className="text-neutral-600 leading-relaxed">High-energy product promos, dynamic cuts, and motion graphics designed to convert viewers into customers.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Short Form Videos */}
          <div className="mt-32">
            <div className="flex items-center gap-4 mb-10">
              <h3 className="text-2xl font-bold font-serif text-black">Shorts & Reels</h3>
              <div className="h-px bg-neutral-200 flex-grow"></div>
              <span className="bg-neutral-100 text-neutral-600 px-3 py-1 text-xs rounded-full font-sans tracking-widest uppercase font-semibold">Vertical</span>
            </div>
            
            {/* Centered Grid for Vertical Videos */}
            <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-10">
              {/* Vertical Video 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[9/16] w-full bg-neutral-100">
                  <iframe 
                    src="https://www.youtube.com/embed/EsjFYz6rgpE" 
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3 text-black font-serif">High-Retention Hooks</h3>
                  <p className="text-neutral-600">Fast-paced, engaging captions, and dynamic b-rolls perfect for TikTok and Reels.</p>
                </div>
              </motion.div>

              {/* Vertical Video 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="w-full rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[9/16] w-full bg-neutral-100">
                  <iframe 
                    src="https://www.youtube.com/embed/ZnLOzOPriGc" 
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3 text-black font-serif">Engaging Vertical Formats</h3>
                  <p className="text-neutral-600">Trend-focused, algorithm-friendly vertical content designed to maximize watch time.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* View More Portfolio CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center bg-[#FCFBF4] border border-neutral-200 rounded-3xl p-10 max-w-3xl mx-auto"
          >
            <h3 className="text-2xl font-bold font-serif text-black mb-4">Want to see more?</h3>
            <p className="text-neutral-600 text-lg mb-8">
              Check out our extended portfolio to see more content and different editing styles.
            </p>
            <a 
              href="https://sharpcutstudio.my.canva.site/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium bg-white text-black border-2 border-black rounded-full hover:bg-black hover:text-[#FCFBF4] transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              View Extended Portfolio <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto bg-[#FCFBF4] rounded-[2.5rem] p-12 md:p-20 border border-neutral-200 shadow-2xl shadow-black/5 text-center">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif text-black">Ready to elevate your content?</h2>
          <p className="text-neutral-600 text-lg mb-10 max-w-2xl mx-auto">
            Skip the forms. Reach out to us directly on WhatsApp and let's start discussing your next big project immediately.
          </p>
          
          <div className="flex justify-center">
            <a 
              href="https://wa.me/917827922018" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-4 bg-[#25D366] text-white hover:bg-[#20bd5a] px-8 py-5 rounded-full transition-all font-bold text-xl hover:scale-105 active:scale-95 shadow-lg shadow-[#25D366]/30"
            >
              <MessageCircle className="w-8 h-8" />
              Chat on WhatsApp Now
            </a>
          </div>

        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 text-center text-neutral-500 text-sm bg-white border-t border-neutral-200">
        <div className="flex justify-center gap-6 mb-6">
          <a href="https://wa.me/917827922018" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-[#25D366] transition-colors">
            <MessageCircle className="w-6 h-6" />
          </a>
        </div>
        <p className="font-serif text-2xl text-black mb-3">Kāryamitra</p>
        <p>© 2026 Kāryamitra Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
