import React from 'react';
import { Star, Users, Calendar, FileText, Smartphone, DollarSign, ThumbsUp, Globe,PlaneIcon } from 'lucide-react';

export default function BookingLedgerLanding() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-400 rounded">
            <PlaneIcon size={25} className="text-white" />
          </div>
          <span className="font-semibold text-gray-900">BookingLedger</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#" className="text-gray-900 font-medium">Home</a>
          <a href="#" className="text-gray-500 hover:text-gray-900">Features</a>
          <a href="#" className="text-gray-500 hover:text-gray-900">About</a>
          <a href="#" className="text-gray-500 hover:text-gray-900">Pricing</a>
        </div>
        <div className="flex gap-4 text-sm">
          <button className="text-black font-medium border-2 cursor-pointer font-sans px-4 py-2">Login</button>
          <button className="text-black font-medium border-2 cursor-pointer font-sans px-4 py-2">Sign up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-4">
            <span className="text-sm text-gray-600">Trusted by 800+ Successful Agencies</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif text-center mb-4 text-gray-900">
            Run your whole travel<br />agency <span className="italic font-bold">with 1 tool</span>
          </h1>
          
          <p className="text-center text-gray-600 mb-8 max-w-xl mx-auto">
            All-in-one CRM platform to help you automate, improve & scale your travel agency's day-to-day operations
          </p>
          
          <div className="flex justify-center mb-16">
            <button className="  border-2 border-orange-200 bg-gray-900 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-gray-800">
              Start Free Trial
              <span className="text-xl">→</span>
            </button>
          </div>

          {/* Dashboard Preview */}
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6">
              <img 
                src="/dashboard.jpeg" 
                alt="BookingLedger Dashboard Preview" 
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8 text-sm text-gray-500">Our Partners</div>
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-60">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gray-200 rounded-full">
                <img src="/food.jpg" alt="Logo 1" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-semibold text-gray-700">LogoIpsum</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gray-900 rounded-full">
                <img src="/Duolingo.jpg" alt="Logo 2" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-semibold text-gray-700">LogoIpsum</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full">
                <img src="/shopify.jpg" alt="Logo 3" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-semibold text-gray-700">LogoIpsum</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-full">
                <img src="/StarSponsor.jpg" alt="Logo 4" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-semibold text-gray-700">LogoIpsum</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full">
                <img src="/Lastly.jpg" alt="Logo 5" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-semibold text-gray-700">logoipsum</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-sm text-orange-600 font-medium">The Problem</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-gray-900">
            What Most Agencies<br />Struggle With
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-2">
                <div className="bg-orange-50 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">PIPELINE</h3>
                  <p className="text-gray-600 text-sm">Leads falling through the cracks due to lack of <span className="font-semibold">central pipeline</span>.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <div className="bg-orange-100 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">CLIENT SATISFACTION</h3>
                  <p className="text-gray-600 text-sm">Making customers happy by <span className="font-semibold">addressing concerns/complaints</span> on time.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-2">
                <div className="bg-orange-100 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">TRACKING</h3>
                  <p className="text-gray-600 text-sm">Having no clarity on <span className="font-semibold">agent performance, commissions</span>, or who owes what.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <div className="bg-blue-100 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">WORKFLOW SLOW</h3>
                  <p className="text-gray-600 text-sm">Working on slow, <span className="font-semibold">clunky, data-less tools</span>. Booking, invoices, cards and invoices etc.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-2">
                <div className="bg-blue-100 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">ADMIN</h3>
                  <p className="text-gray-600 text-sm">Not getting enough admin and backend work <span className="font-semibold">automation admin documentation</span>.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <div className="bg-orange-50 p-4 rounded-3xl">
                  <h3 className="font-semibold text-gray-900 mb-2">VISIBILITY</h3>
                  <p className="text-gray-600 text-sm">Very less or no <span className="font-semibold">tracking customized data insights</span> of single source of truth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-2">
              We Love Our<br />Happy Customers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-200 rounded-full">
                  <img src="/Rachel.jpeg" alt="Logo 1" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Rachel Mars</h4>
                  <p className="text-sm text-gray-500">CEO, Royal Tours - UK</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                BookingLedger has revolutionized the way we manage our tours. Being able to coordinate various aspects of tours, from our vendor database—made clients, properties, to details in one place, is priceless!
              </p>
              <div className="flex items-center gap-1 text-orange-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <span className="text-sm text-gray-600 ml-2">5/5 Stars on Google</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-200 rounded-full">
                  <img src="/Melissa.jpeg" alt="Logo 2" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Melissa K.</h4>
                  <p className="text-sm text-gray-500">Founder, Luxury Escapes</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                The platform is intuitive and packed with features for reservations and communication. With BookingLedger page it feels less like a task system. It has truly made my life managing our operations easier!
              </p>
              <div className="flex items-center gap-1 text-orange-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <span className="text-sm text-gray-600 ml-2">5/5 Stars on Google</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-200 rounded-full">
                  <img src="/Diana.jpeg" alt="Logo 3" className="w-full h-full object-cover rounded-full" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Diana N.</h4>
                  <p className="text-sm text-gray-500">CEO, Safari Magic - NZ</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                We've been using BookingLedger for over a year now, and it's been a game-changer. The customizable dashboards, end-to-end process is seamless & we can sell our deliver value in scale without added admin load to us.
              </p>
              <div className="flex items-center gap-1 text-orange-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <span className="text-sm text-gray-600 ml-2">5/5 Stars on Google</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
              Find The Right Plan<br />For You Needs
            </h2>
          </div>

          <div className="flex justify-center gap-4 mb-12">
            <button className="px-6 py-2 rounded-full bg-white text-gray-900 font-medium">Monthly</button>
            <button className="px-6 py-2 rounded-full text-gray-600">Annually</button>
            <span className="px-4 py-2 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">🔥 MOST POPULAR</span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
              <div className="text-center mb-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">AGENT</h3>
                <div className="text-5xl font-bold text-gray-900 mb-2">$10</div>
                <p className="text-sm text-gray-600">Per Agent Per Month</p>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-700">
                <li>1 agent</li>
                <li>Manage leads & Reservations</li>
                <li>Create Custom Forms & Emails</li>
                <li>Task Management</li>
              </ul>
              <button className="w-full py-3 border-2 border-orange-300 text-gray-900 rounded-full font-medium hover:bg-orange-50">
                Start Free Trial →
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">Book A Demo</p>
            </div>

            {/* Pro Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-orange-400 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-200 text-orange-800 px-4 py-1 rounded-full text-xs font-semibold">
                MOST POPULAR
              </div>
              <div className="text-center mb-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">TRAVEL AGENCY</h3>
                <div className="text-5xl font-bold text-gray-900 mb-2">$60</div>
                <p className="text-sm text-gray-600">Per Agent Per Month</p>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-700">
                <li>3 to 5 agents</li>
                <li>1 admin</li>
                <li>All "Agent features"</li>
                <li>• Commission splitting, reports, admin/basic features</li>
              </ul>
              <button className="w-full py-3 bg-orange-300 text-gray-900 rounded-full font-medium hover:bg-orange-400">
                Start Free Trial →
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">Book A Demo</p>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
              <div className="text-center mb-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">LARGE AGENCY</h3>
                <div className="text-5xl font-bold text-gray-900 mb-2">$69</div>
                <p className="text-sm text-gray-600">Per Agent Per Month</p>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-gray-700">
                <li>Unlimited agents (min 6)</li>
                <li>All "Small Agency" and Agent features</li>
                <li>All "Agency features"</li>
                <li>All "Small Agency" features</li>
                <li>All 50 features</li>
              </ul>
              <button className="w-full py-3 border-2 border-gray-300 text-gray-900 rounded-full font-medium hover:bg-gray-50">
                Start Free Trial →
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">Book A Demo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-sm text-orange-600 font-medium">Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-gray-900">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-32 h-32 bg-orange-100 rounded-2xl mx-auto mb-4">
                <img src="/AGENCIES.jpeg" alt="Logo 1" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <h4 className="text-sm font-semibold text-gray-500 mb-2">FOR AGENCIES</h4>
              <p className="text-sm text-gray-700">Total control & visibility across team performance, revenue & profitability.</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-orange-100 rounded-2xl mx-auto mb-4">
                <img src="/AGENTS.jpeg" alt="Logo 2" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <h4 className="text-sm font-semibold text-gray-500 mb-2">FOR AGENTS</h4>
              <p className="text-sm text-gray-700">Designed to work with immediate, basic travel tools to close on a seller.</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-orange-100 rounded-2xl mx-auto mb-4">
                <img src="/CUSTOMERS.jpeg" alt="Logo 3" className="w-full h-full object-cover rounded-2xl" />
              </div>
              <h4 className="text-sm font-semibold text-gray-500 mb-2">HAPPY CUSTOMERS</h4>
              <p className="text-sm text-gray-700">Simplified invoice, account-level fast response & improved inquiry times.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-orange-100 to-orange-200">
        <div className="max-w-5xl mx-auto flex items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              Ready To Upgrade<br />Your Operations?
            </h2>
            <p className="text-gray-700 mb-8">
              Trade your agency's frustration for productivity today. No commitments, cancel anytime.
            </p>
            <button className="bg-gray-900 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-gray-800 mb-4">
              Start Free Trial
              <span className="text-xl">→</span>
            </button>
            <p className="text-sm text-gray-800">No credit card required. Get started in minutes.</p>
          </div>
          <div className="flex-1 hidden md:block">
            <div className="w-full h-96 bg-white rounded-2xl">
              <img src="/CTA.jpeg" alt="CTA Image" className="w-full h-96 object-cover rounded-2xl mb-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-4 text-gray-900">
            All You Need To<br /><span className="text-orange-700">Manage Your Agency</span>
          </h2>
          <p className="text-center text-gray-600 mb-16">
            Let the features of our platform let you focus on delivering great experiences
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">CRM For Leads</h3>
              <p className="text-sm text-gray-600">Automate leads capture, Quotation, Follow Up, Task workflows & pipeline stages.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Reservations & Tasks</h3>
              <p className="text-sm text-gray-600">Create invoices, collect client information, payments and char-backs, and never miss an exchange.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Commissions & Reporting</h3>
              <p className="text-sm text-gray-600">Full commission and search control (cancels-commissions, clawbacks), and what you've earned and what's pending.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Client Communications</h3>
              <p className="text-sm text-gray-600">Secure forms, invoices, announcements (including client-facing reports).</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Graternity & Audit Tools</h3>
              <p className="text-sm text-gray-600">Profile agents, supervisors, have yearly audits within total admin capabilities & oversight.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 text-black bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe size={28} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Global UX & Tools</h3>
              <p className="text-sm text-gray-600">Access calendars, international, multilingual total interface with the most features.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-orange-400 rounded">
                  <PlaneIcon size={25} className="text-white" />
                </div>
                <span className="font-semibold text-gray-900">BookingLedger</span>
              </div>
              <p className="text-sm text-gray-600">
                Built for travel agencies who want to meet clients' real-time, full accounting-grade products, cookies, and parties all of mind.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Home</a></li>
                <li><a href="#" className="hover:text-gray-900">Features</a></li>
                <li><a href="#" className="hover:text-gray-900">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>+1 567 264 789</li>
                <li>contact@email.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-orange-200 pt-8 flex justify-between items-center text-sm text-gray-600">
            <p>© 2025 BookingLedger. All Rights Reserved</p>
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}