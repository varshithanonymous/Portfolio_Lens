"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    "name": "",
    "email": "",
    "event_date": "",
    "session_type": "",
    "location": "",
    "hours_needed": "",
    "vision_style": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
    "name": "",
    "email": "",
    "event_date": "",
    "session_type": "",
    "location": "",
    "hours_needed": "",
    "vision_style": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b py-4" style={{ borderColor: "#334155", background: "#0f172add" }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Portfolio Lens</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
            <button className="rounded-xl px-6 py-2 font-semibold" style={{ background: "#6366f1" }}>Get Started</button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Capture Life's Most Beautiful Moments</h1>
            <p className="text-xl md:text-3xl opacity-90 mb-10">From timeless wedding memories to stunning portraits and impactful commercial shots, Portfolio Lens brings your vision to life.</p>
            <div className="flex gap-4 justify-center">
              <button className="rounded-xl px-12 py-6 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>View My Work</button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect" style={{ borderColor: "#334155" }}>Book a Session</button>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">📸</div><h3 className="text-2xl font-bold mb-3">Diverse Expertise</h3><p className="opacity-80">Specialized in weddings, portraits, and commercial photography to cater to a wide range of needs.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🎨</div><h3 className="text-2xl font-bold mb-3">Customizable Packages</h3><p className="opacity-80">Flexible pricing and tailored options to suit your unique event and vision.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">🕒</div><h3 className="text-2xl font-bold mb-3">Timeless Delivery</h3><p className="opacity-80">Quick turnaround times without compromising quality, ensuring you receive your photos in a timely manner.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">⭐</div><h3 className="text-2xl font-bold mb-3">Client-Centered Experience</h3><p className="opacity-80">From consultation to delivery, every step is designed with your satisfaction in mind.</p></div>
          </div>
        </section>

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Portfolio Lens perfectly captured every emotional and joyful moment of our wedding day. The photos are breathtaking, and we couldn’t be happier!"</p><div><div className="font-bold">Emily Johnson</div><div className="opacity-70">Bride</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"The commercial photos exceeded our expectations and gave our website and advertisements a professional, polished look. Highly recommend!"</p><div><div className="font-bold">Mark Anderson</div><div className="opacity-70">CEO</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Our family portraits came out beautifully and captured our personalities so well. The entire process was smooth and enjoyable."</p><div><div className="font-bold">Sarah Lee</div><div className="opacity-70">Mother of Two</div></div></div>
          </div>
        </section>

        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div><label className="block mb-2 font-semibold">Full Name</label><input type="text" name="name" required value={formData.name} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="John Doe" /></div>
<div><label className="block mb-2 font-semibold">Email</label><input type="email" name="email" required value={formData.email} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="email@example.com" /></div>
<div><label className="block mb-2 font-semibold">Event Date</label><input type="text" name="event_date" required value={formData.event_date} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Select a date" /></div>
<div><label className="block mb-2 font-semibold">Type of Session</label><input type="text" name="session_type" required value={formData.session_type} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Select session type" /></div>
<div><label className="block mb-2 font-semibold">Location</label><input type="text" name="location" required value={formData.location} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Event location" /></div>
<div><label className="block mb-2 font-semibold">Number of Hours Needed</label><input type="number" name="hours_needed" required value={formData.hours_needed} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Enter number of hours" /></div>
<div><label className="block mb-2 font-semibold">Vision/Style Preferences</label><textarea name="vision_style" required value={formData.vision_style} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Describe your vision or style preferences"></textarea></div>
              {submitStatus === "success" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#10b981", color: "white" }}>✓ Submitted!</div>}
              {submitStatus === "error" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#ef4444", color: "white" }}>✗ Error!</div>}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-xl px-8 py-5 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>
                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{ borderColor: "#334155" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 Portfolio Lens • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
