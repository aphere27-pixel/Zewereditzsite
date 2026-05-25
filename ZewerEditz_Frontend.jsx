import React, { useState, useEffect } from 'react';
import { Check, Play, Users, Zap, TrendingUp, Music, DollarSign, Shield, Star, AlertCircle, Copy, Eye, EyeOff } from 'lucide-react';

export default function ZewerEditzWebsite() {
  const [subscriberCount, setSubscriberCount] = useState(87);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(199);
  const [showPassword, setShowPassword] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminLogged, setAdminLogged] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  // Configuration
  const CONFIG = {
    BRAND: 'ZewerEditz',
    UPI_ID: 'divyanshuu07@fam',
    EMAIL: 'zenitsuestin@gmail.com',
    WHATSAPP: '6351115774',
    PRICE_EARLY: 199,
    PRICE_REGULAR: 299,
    EARLY_LIMIT: 200,
    ADMIN_PASSWORD: 'zewer@123',
    RAZORPAY_KEY: 'YOUR_RAZORPAY_KEY_HERE'
  };

  // Update price based on subscriber count
  useEffect(() => {
    if (subscriberCount >= CONFIG.EARLY_LIMIT) {
      setCurrentPrice(CONFIG.PRICE_REGULAR);
    } else {
      setCurrentPrice(CONFIG.PRICE_EARLY);
    }
  }, [subscriberCount]);

  // PDF Sections
  const PDF_SECTIONS = [
    {
      num: '1',
      title: 'Channel Name & Niche',
      desc: 'Choose the perfect niche and craft a compelling channel name that stands out'
    },
    {
      num: '2',
      title: 'How to Upload Shorts',
      desc: 'Master the art of uploading YouTube Shorts with optimal settings and timing'
    },
    {
      num: '3',
      title: 'Editing Techniques',
      desc: 'Learn professional editing skills that make your content viral-worthy'
    },
    {
      num: '4',
      title: '100K Blueprint',
      desc: 'The exact roadmap I used to reach 100K subscribers in just 30 days'
    },
    {
      num: '5',
      title: 'Viral Secrets',
      desc: 'Proven strategies to make your content go viral and reach millions'
    },
    {
      num: '6',
      title: 'Upload Timing',
      desc: 'Discover the best times to upload for maximum views and engagement'
    },
    {
      num: '7',
      title: 'Monetization & Vision',
      desc: 'Turn your channel into a money-making machine and scale your business'
    }
  ];

  // Testimonials
  const TESTIMONIALS = [
    {
      name: 'Aditya Sharma',
      subs: '150K+',
      text: 'ZewerEditz guide literally changed my life! I went from 0 to 50K in 2 months!',
      image: '👨‍💼'
    },
    {
      name: 'Priya Patel',
      subs: '200K+',
      text: 'The 100K blueprint is genius! Every step is explained perfectly. Worth every rupee!',
      image: '👩‍💼'
    },
    {
      name: 'Rahul Singh',
      subs: '120K+',
      text: 'Best YouTube guide ever! I implemented the viral secrets and got 500K views on one short!',
      image: '👨‍🎓'
    },
    {
      name: 'Neha Gupta',
      subs: '180K+',
      text: 'The editing techniques section alone is worth the price. Game changer!',
      image: '👩‍🎨'
    },
    {
      name: 'Vikram Kumar',
      subs: '95K+',
      text: 'Finally monetized my channel! The monetization section gave me everything I needed!',
      image: '👨‍💻'
    }
  ];

  // Admin Login Handler
  const handleAdminLogin = () => {
    if (adminPassword === CONFIG.ADMIN_PASSWORD) {
      setAdminLogged(true);
      setAdminPassword('');
    } else {
      alert('❌ Wrong password!');
    }
  };

  // Payment Handler
  const handlePaymentClick = (method) => {
    setSelectedPayment(method);
    setShowPaymentModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitPayment = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('❌ Please fill all fields');
      return;
    }

    const orderId = `ZW-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    if (selectedPayment === 'upi') {
      const upiString = `upi://pay?pa=${CONFIG.UPI_ID}&pn=ZewerEditz&am=${currentPrice}&tn=Order%20${orderId}&tr=${orderId}`;
      window.location.href = upiString;
    } else if (selectedPayment === 'razorpay') {
      alert(`Razorpay integration coming soon!\nOrder ID: ${orderId}\nAmount: ₹${currentPrice}`);
    }

    setOrderPlaced(true);
    setTimeout(() => {
      setShowPaymentModal(false);
      setOrderPlaced(false);
      setFormData({ name: '', email: '', phone: '' });
      setSubscriberCount(prev => prev + 1);
    }, 2000);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('✅ Copied!');
  };

  // ==================== ADMIN DASHBOARD ====================
  if (adminLogged) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-red-950 to-black text-white">
        <nav className="bg-black bg-opacity-80 backdrop-blur-md border-b-2 border-red-600 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-red-500">🔐 ZewerEditz Admin</div>
            <button
              onClick={() => setAdminLogged(false)}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition"
            >
              Logout
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 mb-2">Total Orders</p>
              <p className="text-4xl font-bold text-red-400">{subscriberCount}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 mb-2">Current Price</p>
              <p className="text-4xl font-bold text-red-400">₹{currentPrice}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 mb-2">Subscribers</p>
              <p className="text-4xl font-bold text-red-400">{subscriberCount}/{CONFIG.EARLY_LIMIT}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-950 rounded-lg p-6 border border-red-600">
              <p className="text-gray-300 mb-2">Est. Revenue</p>
              <p className="text-4xl font-bold text-red-400">₹{subscriberCount * currentPrice}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-lg border border-red-600 p-6">
            <h2 className="text-2xl font-bold mb-6 text-red-400">📊 Dashboard Info</h2>
            <div className="space-y-4 text-gray-300">
              <p>✅ <strong>Subscriber Counter:</strong> {subscriberCount} / {CONFIG.EARLY_LIMIT}</p>
              <p>✅ <strong>Price Logic:</strong> First {CONFIG.EARLY_LIMIT} = ₹{CONFIG.PRICE_EARLY}, After = ₹{CONFIG.PRICE_REGULAR}</p>
              <p>✅ <strong>Status:</strong> {subscriberCount >= CONFIG.EARLY_LIMIT ? '🔴 REGULAR PRICING ACTIVE' : '🟢 EARLY BIRD PRICING'}</p>
              <p>✅ <strong>Remaining Early Slots:</strong> {Math.max(0, CONFIG.EARLY_LIMIT - subscriberCount)}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ADMIN LOGIN ====================
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-red-950 to-black text-white flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border-2 border-red-600 max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-red-500">🔐 Admin Login</h2>
            <p className="text-gray-400 mt-2">ZewerEditz Control Panel</p>
          </div>

          <div className="relative mb-6">
            <input
              type={showPassword ? 'text' : 'password'}
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
              placeholder="Enter Admin Password"
              className="w-full bg-gray-800 border-2 border-red-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none pr-12"
              autoFocus
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            onClick={handleAdminLogin}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition mb-4"
          >
            Login
          </button>

          <button
            onClick={() => setIsAdmin(false)}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition border border-gray-600"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  // ==================== MAIN SALES PAGE ====================
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white">
      {/* Navigation */}
      <nav className="bg-black bg-opacity-90 backdrop-blur-md sticky top-0 z-40 border-b-2 border-red-600">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🔴</div>
            <span className="text-2xl font-bold text-red-500">ZewerEditz</span>
          </div>
          <button
            onClick={() => setIsAdmin(true)}
            className="text-xs px-3 py-1 bg-red-900 hover:bg-red-800 rounded text-red-300"
          >
            Admin
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <span className="inline-block bg-red-900 bg-opacity-50 border border-red-600 px-4 py-2 rounded-full text-red-400 text-sm font-bold">
                🔥 LIMITED TIME OFFER
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
              <span className="text-white">YouTube</span>
              <br />
              <span className="text-red-500">FULL GUIDE</span>
            </h1>

            <p className="text-2xl text-red-400 font-bold mb-4">
              The Exact Strategy That Got Me 100K+ Subs in 30 Days
            </p>

            <p className="text-xl text-gray-300 mb-8">
              Learn the step-by-step method I used to grow my YouTube channel and reach 100K+ subscribers. This guide covers niche selection, uploading Shorts, editing tips, viral strategies, and monetization.
            </p>

            <div className="mb-8">
              <div className="bg-gradient-to-r from-red-900 to-red-950 rounded-lg p-6 border border-red-600 mb-6">
                <p className="text-gray-300 text-sm mb-2">⚡ EARLY BIRD PRICING</p>
                <p className="text-gray-400 text-sm mb-4">First {CONFIG.EARLY_LIMIT} customers get special price!</p>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-black text-red-400">₹{currentPrice}</span>
                  {subscriberCount < CONFIG.EARLY_LIMIT && (
                    <span className="text-sm bg-red-600 px-3 py-1 rounded text-white font-bold">
                      {CONFIG.EARLY_LIMIT - subscriberCount} slots left!
                    </span>
                  )}
                </div>
              </div>

              {subscriberCount >= CONFIG.EARLY_LIMIT && (
                <div className="bg-yellow-900 bg-opacity-30 border border-yellow-600 rounded-lg p-3 mb-4">
                  <p className="text-yellow-400 text-sm">⚠️ Early bird offer ended. Regular price now ₹{CONFIG.PRICE_REGULAR}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4 mb-8">
              <button
                onClick={() => handlePaymentClick('upi')}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-lg"
              >
                💳 Pay with UPI - ₹{currentPrice}
              </button>
              <button
                onClick={() => handlePaymentClick('razorpay')}
                className="px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-lg transition border-2 border-red-600"
              >
                💰 Card / PayPal - ₹{currentPrice}
              </button>
            </div>

            {/* Subscriber Counter */}
            <div className="flex items-center gap-3 text-gray-300">
              <Users className="w-5 h-5 text-red-400" />
              <span>
                <strong className="text-red-400">{subscriberCount}</strong> students already enrolled
              </span>
            </div>
          </div>

          {/* Right Side - Product Display */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl blur-3xl opacity-30"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border-2 border-red-600">
              <div className="text-center space-y-6">
                <div className="text-6xl">🎬</div>
                <h3 className="text-3xl font-black text-red-400">YouTube Full Guide</h3>
                <p className="text-gray-400">Complete step-by-step course</p>

                <div className="space-y-3 pt-6 border-t border-red-600">
                  <div className="flex items-center justify-between text-sm">
                    <span>7 Complete Sections</span>
                    <span className="text-red-400 font-bold">✅</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>100K Blueprint</span>
                    <span className="text-red-400 font-bold">✅</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Editing Secrets</span>
                    <span className="text-red-400 font-bold">✅</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Viral Strategies</span>
                    <span className="text-red-400 font-bold">✅</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Sections */}
      <section className="bg-black bg-opacity-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-black text-center mb-16">
            <span className="text-red-500">7 Complete</span> <span className="text-white">Sections</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PDF_SECTIONS.map((section, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-900 to-black rounded-lg p-6 border-2 border-red-600 hover:border-red-500 transition transform hover:scale-105"
              >
                <div className="text-5xl font-black text-red-500 mb-4">{section.num}</div>
                <h3 className="text-xl font-bold text-white mb-2">{section.title}</h3>
                <p className="text-gray-400 text-sm">{section.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-black text-center mb-16">
          What You'll <span className="text-red-500">Master</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: '🎯', title: 'Find Your Niche', desc: 'Choose a profitable niche that matches your passion' },
            { icon: '📱', title: 'YouTube Shorts Mastery', desc: 'Optimize every short for maximum views and engagement' },
            { icon: '✂️', title: 'Editing Like a Pro', desc: 'Create viral-worthy content with professional editing' },
            { icon: '📈', title: '100K Blueprint', desc: 'The exact roadmap to 100K subscribers in 30 days' },
            { icon: '🚀', title: 'Go Viral', desc: 'Proven strategies to make content go viral instantly' },
            { icon: '⏰', title: 'Perfect Upload Times', desc: 'Post when your audience is most active' },
            { icon: '💰', title: 'Monetization Secrets', desc: 'Turn your channel into a money-making machine' },
            { icon: '👁️', title: 'Lifetime Access', desc: 'Access the course forever, updated monthly' },
          ].map((feature, idx) => (
            <div key={idx} className="flex gap-4 items-start">
              <div className="text-4xl mt-2">{feature.icon}</div>
              <div>
                <h3 className="font-bold text-lg text-white mb-1">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-black bg-opacity-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-center mb-16">
            What <span className="text-red-500">Students Say</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-900 to-black rounded-lg p-6 border border-red-600"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-red-400 text-sm font-bold">{testimonial.subs} subs</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">"{testimonial.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl font-black mb-8">Ready to Hit <span className="text-red-500">100K?</span></h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Join hundreds of creators who are already using this guide to grow their channels. Limited early bird pricing available!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => handlePaymentClick('upi')}
            className="px-12 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-lg transition transform hover:scale-105"
          >
            Get Instant Access - ₹{currentPrice}
          </button>
          <button
            onClick={() => handlePaymentClick('razorpay')}
            className="px-12 py-4 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-lg transition border-2 border-red-600"
          >
            Other Payment Options
          </button>
        </div>
      </section>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-md w-full border-2 border-red-600">
            {orderPlaced ? (
              <div className="text-center">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-2xl font-bold text-red-400 mb-2">Order Placed!</h3>
                <p className="text-gray-300 mb-4">Thank you for your purchase!</p>
                <p className="text-sm text-gray-400">Check your email for the download link.</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-red-400 mb-6">
                  {selectedPayment === 'upi' ? '💳 Pay with UPI' : '💰 Card / PayPal'}
                </h3>

                <div className="space-y-4 mb-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border-2 border-red-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border-2 border-red-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border-2 border-red-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-red-600">
                  <div className="flex justify-between mb-2">
                    <span>Amount:</span>
                    <span className="font-bold text-lg text-red-400">₹{currentPrice}</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmitPayment}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition mb-3"
                >
                  Proceed to Payment
                </button>

                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition border border-gray-600"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black border-t-2 border-red-600 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-red-400 mb-4">ZewerEditz</h4>
              <p className="text-gray-400 text-sm">Your path to YouTube success starts here.</p>
            </div>
            <div>
              <h4 className="font-bold text-red-400 mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>📧 {CONFIG.EMAIL}</p>
                <p>💬 WhatsApp: {CONFIG.WHATSAPP}</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-red-400 mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>📋 Terms & Conditions</p>
                <p>🔒 Privacy Policy</p>
              </div>
            </div>
          </div>
          <div className="border-t border-red-600 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 ZewerEditz. All rights reserved. | Grow Your YouTube Channel Like a Pro!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}