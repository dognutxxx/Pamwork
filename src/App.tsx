/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ScrollyTellingSection from './components/ScrollyTellingSection';

export default function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light text-charcoal font-body">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-stone-200/50 bg-white/80 backdrop-blur-md px-6 py-4 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">hotel_class</span>
          <h2 className="text-xl font-bold tracking-tight text-charcoal uppercase">Luxury Glow</h2>
        </div>

      </header>

      {/* Main Content Wrapper */}
      <main className="flex-grow pt-20">
        {/* Hero Section: Scrollytelling Texture Focus */}
        <section className="relative flex flex-col lg:flex-row min-h-[90vh] items-center justify-center px-6 lg:px-20 py-12 gap-12 lg:gap-24 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-surface-cream to-white pointer-events-none opacity-50"></div>
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

          {/* Text Content */}
          <div className="relative z-10 flex flex-col items-start gap-8 max-w-xl lg:w-1/2 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-3 py-1 bg-primary/5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">New Arrival</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-light text-charcoal leading-[1.1] tracking-tight">
              The Art <br />
              of the <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-600 italic">Glow</span>
            </h1>
            <p className="text-lg text-stone-600 font-light leading-relaxed max-w-md">
              Experience the transformative power of pure gold infusion. A texture so rich, it redefines radiance. Melts into skin upon contact for an instant, lasting golden hour glow.
            </p>


          </div>

          {/* Video/Visual Container */}
          <div className="relative z-10 w-full lg:w-1/2 aspect-[4/5] lg:aspect-square max-h-[700px]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-2xl shadow-stone-300 group">
              {/* Abstract placeholder for video texture */}
              <div 
                className="absolute inset-0 bg-stone-200 transition-transform duration-700 group-hover:scale-105 bg-cover bg-center" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBTggociD9leSfFZgSEKGevR1ZtWZMJrJ7qfKpi5bOppniHCM3Qh6cOa7hvBcbryAnSQGXjkC40Es54am7SfWDeJjS2kqN_jxf27HHz0bKiULeYIUbRWplhpneBstUVGZFUpo8_3CaXmJYlHtzu0YHnGp_GR3P-AplLHhWgjPCRw2mqLBq5w2fbrPHEggLsP8F2SILTxp-5ZiNCSuiFv21J6g_SwT_XR5acV8Ek-EQTlKWaPH76V71IOUzwNr2qy5XCpHvHzP11yz4')" }}
              >
              </div>
              {/* Overlay UI on Video */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl bg-white/10 backdrop-blur-md p-4 border border-white/20">
                <div className="text-white">
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80">Texture Focus</p>
                  <p className="text-sm font-medium">Viscous Gold Infusion</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-white cursor-pointer hover:bg-white/40 transition">
                  <span className="material-symbols-outlined">volume_off</span>
                </div>
              </div>
            </div>
            {/* Floating decorative elements */}
            <div className="absolute -bottom-6 -left-6 z-20 rounded-lg bg-white p-4 shadow-lg animate-bounce-slow">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">verified</span>
                <div>
                  <p className="text-xs font-bold uppercase text-stone-500">Pure Gold</p>
                  <p className="text-sm font-bold text-charcoal">24k Flakes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scrollytelling Section */}
        <ScrollyTellingSection />

        {/* Features Grid */}
        <section className="px-6 py-20 lg:px-20 bg-white border-t border-stone-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Feature 1 */}
            <div className="group flex flex-col gap-4 p-8 rounded-2xl bg-background-light hover:bg-white border border-transparent hover:border-stone-200 transition-all duration-300 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <h3 className="text-xl font-bold text-charcoal">Viscous Gold</h3>
              <p className="text-stone-600 leading-relaxed">
                Infused with 24k gold flakes suspended in a rich, honey-like texture that isn't sticky.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="group flex flex-col gap-4 p-8 rounded-2xl bg-background-light hover:bg-white border border-transparent hover:border-stone-200 transition-all duration-300 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">flash_on</span>
              </div>
              <h3 className="text-xl font-bold text-charcoal">Instant Absorption</h3>
              <p className="text-stone-600 leading-relaxed">
                Despite its richness, the formula melts into skin upon contact, leaving zero residue.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="group flex flex-col gap-4 p-8 rounded-2xl bg-background-light hover:bg-white border border-transparent hover:border-stone-200 transition-all duration-300 hover:shadow-xl hover:shadow-stone-200/50">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <h3 className="text-xl font-bold text-charcoal">Radiant Finish</h3>
              <p className="text-stone-600 leading-relaxed">
                Leaves a dewy, non-greasy shine that mimics the golden hour light on your skin.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonial / Social Proof */}
        <section className="py-24 bg-background-light relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="flex justify-center gap-1 mb-6 text-primary">
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
              <span className="material-symbols-outlined fill-current">star</span>
            </div>
            <blockquote className="text-3xl md:text-4xl font-display font-medium text-charcoal leading-tight mb-8">
              "I've never felt a texture like this before. It's thick yet absorbs instantly. My skin looks expensive."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div 
                className="w-12 h-12 rounded-full bg-stone-300 border-2 border-white bg-cover bg-center" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-8oQmUOmqxOvHYCeFpj4I7lJXMurIKKDMoHXNh2J4-wx00e-kjSKMbqmLQfFtRIN3MZKMhoNWAvpZ2WepgpBcdAd_DAZ7pY1xt_ANdSnBqQoIIhJf6OqC-NZbt1nfOQQJODnicZuERFCPRzXx4W_jY_u5aXRqWvyqV1Pvcixse5jRL52K8SzqxwNuvNg0PtANv7NFnuyT45WjITSAguRuQG9Iw463d9omIH1FzIj7ObAtiTmRkIp6u5rMOapnWgTkhS9FI0s-sS4')" }}
              >
              </div>
              <div className="text-left">
                <div className="font-bold text-charcoal">Isabella R.</div>
                <div className="text-xs uppercase tracking-widest text-primary font-bold">Verified Buyer</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between gap-12">
          <div className="flex flex-col gap-6 max-w-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">hotel_class</span>
              <h2 className="text-lg font-bold tracking-tight text-charcoal uppercase">Luxury Glow</h2>
            </div>
            <p className="text-stone-500 text-sm leading-relaxed">
              Redefining luxury skincare with textures that transform and ingredients that perform. Experience the glow.
            </p>
            <div className="flex gap-4 mt-2">
              <a className="w-10 h-10 rounded-full bg-background-light flex items-center justify-center text-charcoal hover:bg-primary hover:text-white transition-colors" href="#">
                {/* Instagram icon replacement */}
                <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
              </a>
              <a className="w-10 h-10 rounded-full bg-background-light flex items-center justify-center text-charcoal hover:bg-primary hover:text-white transition-colors" href="#">
                {/* Twitter icon replacement */}
                <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-12 lg:gap-24">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-charcoal uppercase tracking-widest text-sm">Shop</h4>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Best Sellers</a>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">New Arrivals</a>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Sets & Gifts</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-charcoal uppercase tracking-widest text-sm">Support</h4>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">FAQ</a>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Shipping</a>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Contact Us</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-charcoal uppercase tracking-widest text-sm">Legal</h4>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Privacy Policy</a>
              <a className="text-stone-500 hover:text-primary text-sm" href="#">Terms of Service</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 pt-8 border-t border-stone-100 text-center md:text-left text-xs text-stone-400">
          <p>© 2024 Luxury Glow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
