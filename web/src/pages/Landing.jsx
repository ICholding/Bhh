import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Car, Home, Users, Shield, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SiteFooter from '@/components/footer/SiteFooter';
import ReviewsSlideDrawer from '@/components/reviews/ReviewsSlideDrawer';

export default function Landing() {
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    reason: 'Personal Care',
    message: ''
  });

  const services = [
    { icon: Heart, title: 'Personal Care', desc: 'Compassionate assistance' },
    { icon: Car, title: 'Transportation', desc: 'Safe, reliable rides' },
    { icon: Home, title: 'Home Services', desc: 'Support at home' },
    { icon: Users, title: 'Companion Care', desc: 'Meaningful connection' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('submitting');
    
    try {
      const response = await fetch('https://187.77.215.94/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: json.stringify(formData),
      });
      
      if (response.ok) {
        setFormState('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          reason: 'Personal Care',
          message: ''
        });
      } else {
        setFormState('error');
      }
    } catch (error) {
      console.error('Lead submission error:', error);
      setFormState('error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-cyan-50 overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 py-3 flex items-center justify-end">
          <Link to={createPageUrl('Auth')}>
            <Button size="sm" className="rounded-full bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-5 shadow-sm">
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 pt-12 pb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Trusted Healthcare Partner
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
            On-Demand Healthcare
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
              Support & Services
            </span>
          </h1>
          
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Trusted help at home and in the community. Quality care when you need it most.
          </p>

          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <Link to={createPageUrl('Register')}>
              <Button className="w-full h-14 text-lg font-semibold rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 shadow-lg shadow-blue-500/25">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            
            <Link to={createPageUrl('Auth')}>
              <Button className="w-full h-14 text-lg font-semibold rounded-2xl bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 shadow-sm">
                Welcome Back
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="px-4 pb-12">
        <h2 className="text-xl font-semibold text-gray-900 text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center mb-3">
                <service.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">{service.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="px-4 pb-20">
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-3xl p-6 text-white text-center max-w-md mx-auto">
          <div className="flex justify-center gap-8 mb-4">
            <div>
              <p className="text-3xl font-bold">10K+</p>
              <p className="text-sm text-white/80">Clients Served</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.9</p>
              <p className="text-sm text-white/80">Average Rating</p>
            </div>
            <div>
              <p className="text-3xl font-bold">24/7</p>
              <p className="text-sm text-white/80">Support</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm">
            <Clock className="w-4 h-4" />
            Available when you need us
          </div>
        </div>
      </section>


      {/* Native Lead Intake Form */}
      <section className='px-4 pb-12' id="intake-form">
        <div className='max-w-md mx-auto'>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className='bg-white rounded-3xl p-8 shadow-xl border border-gray-100'
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Assistance</h2>
            <p className="text-gray-500 mb-8">Our care team will contact you within 24 hours.</p>
            
            {formState === 'success' ? (
              <div className="py-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Request Received!</h3>
                <p className="text-gray-600 mb-8">Thank you for reaching out. We have received your information and are reviewing it now.</p>
                <Button 
                  onClick={() => setFormState('idle')}
                  className="rounded-xl px-8"
                >
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase ml-1">First Name</label>
                    <input 
                      required
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Last Name</label>
                    <input 
                      required
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Email</label>
                  <input 
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="jane@example.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Phone</label>
                  <input 
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="(555) 000-0000"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Service Needed</label>
                  <select 
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {services.map(s => <option key={s.title}>{s.title}</option>)}
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="How can we help?"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 text-lg font-bold shadow-lg shadow-blue-500/20 mt-4"
                >
                  {formState === 'submitting' ? 'Submitting...' : 'Send Request'}
                  <Send className="w-5 h-5 ml-2" />
                </Button>

                {formState === 'error' && (
                  <p className="text-red-500 text-sm text-center mt-2 font-medium">Something went wrong. Please try again.</p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter onReviewsClick={() => setReviewsOpen(true)} />
      
      {/* Reviews Drawer */}
      <ReviewsSlideDrawer open={reviewsOpen} onClose={() => setReviewsOpen(false)} />
    </div>
  );
}
