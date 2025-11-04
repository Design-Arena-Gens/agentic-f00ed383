'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Zap,
  Bitcoin,
  TrendingUp,
  Lock,
  FileCheck,
  RefreshCw,
  Clock,
  IndianRupee,
  CheckCircle,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

export default function Home() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [btcCollateral, setBtcCollateral] = useState(0.15);
  const [tenure, setTenure] = useState(6);
  const [menuOpen, setMenuOpen] = useState(false);

  const calculateMonthlyPayment = () => {
    const annualRate = 0.12;
    const monthlyRate = annualRate / 12;
    return (loanAmount * monthlyRate).toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pledg-navy via-gray-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-pledg-navy/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Bitcoin className="w-8 h-8 text-bitcoin-orange" />
              <span className="text-2xl font-bold gradient-text">Pledg</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#features" className="hover:text-bitcoin-orange transition">Features</a>
              <a href="#how-it-works" className="hover:text-bitcoin-orange transition">How It Works</a>
              <a href="#calculator" className="hover:text-bitcoin-orange transition">Calculator</a>
              <a href="#compliance" className="hover:text-bitcoin-orange transition">Compliance</a>
            </div>

            <div className="hidden md:flex space-x-4">
              <button className="px-4 py-2 border border-bitcoin-orange text-bitcoin-orange rounded-lg hover:bg-bitcoin-orange/10 transition">
                Login
              </button>
              <button className="px-4 py-2 bg-bitcoin-orange text-white rounded-lg hover:bg-bitcoin-dark transition">
                Get Started
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-pledg-navy border-t border-gray-800">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block hover:text-bitcoin-orange transition">Features</a>
              <a href="#how-it-works" className="block hover:text-bitcoin-orange transition">How It Works</a>
              <a href="#calculator" className="block hover:text-bitcoin-orange transition">Calculator</a>
              <a href="#compliance" className="block hover:text-bitcoin-orange transition">Compliance</a>
              <button className="w-full px-4 py-2 border border-bitcoin-orange text-bitcoin-orange rounded-lg">
                Login
              </button>
              <button className="w-full px-4 py-2 bg-bitcoin-orange text-white rounded-lg">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Unlock Liquidity.<br />
              <span className="gradient-text">Keep Your Bitcoin.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              India's first fully compliant Bitcoin-backed INR lending platform.
              Access instant loans without selling your crypto assets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-bitcoin-orange text-white rounded-lg text-lg font-semibold hover:bg-bitcoin-dark transition transform hover:scale-105">
                Apply for Loan
              </button>
              <button className="px-8 py-4 border-2 border-bitcoin-orange text-bitcoin-orange rounded-lg text-lg font-semibold hover:bg-bitcoin-orange/10 transition">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
          >
            {[
              { label: 'Loans Disbursed', value: '₹50Cr+' },
              { label: 'Active Users', value: '5,000+' },
              { label: 'Loan Approval Time', value: '<5 min' },
              { label: 'Bitcoin Secured', value: '₹100Cr+' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-bitcoin-orange">{stat.value}</div>
                <div className="text-gray-400 mt-2">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose <span className="gradient-text">Pledg</span>?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-12 h-12" />,
                title: 'Instant Approval',
                description: 'Get your loan approved in under 5 minutes with automated processing and instant INR disbursal to your bank account.'
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: 'RBI Compliant',
                description: 'Fully compliant with RBI Digital Lending Directions (2025). Licensed NBFC partnerships ensure regulatory adherence.'
              },
              {
                icon: <Lock className="w-12 h-12" />,
                title: 'Multi-Sig Security',
                description: 'Your Bitcoin is secured with multi-signature wallets and institutional-grade custody solutions.'
              },
              {
                icon: <TrendingUp className="w-12 h-12" />,
                title: 'Real-Time LTV Monitoring',
                description: 'Track your loan-to-value ratio 24/7 with live Bitcoin price feeds and automated alerts.'
              },
              {
                icon: <RefreshCw className="w-12 h-12" />,
                title: 'Flexible Repayment',
                description: 'Interest-only monthly payments with flexible tenure options from 3-12 months.'
              },
              {
                icon: <FileCheck className="w-12 h-12" />,
                title: 'Full Transparency',
                description: 'Complete visibility on interest rates, fees, and loan terms. No hidden charges.'
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-pledg-navy p-8 rounded-2xl border border-gray-800 hover:border-bitcoin-orange transition"
              >
                <div className="text-bitcoin-orange mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Get Your Loan in <span className="gradient-text">4 Simple Steps</span>
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Connect Wallet',
                description: 'Link your Bitcoin wallet securely to our platform'
              },
              {
                step: '02',
                title: 'Choose Amount',
                description: 'Select loan amount and tenure based on your Bitcoin collateral'
              },
              {
                step: '03',
                title: 'Pledge Bitcoin',
                description: 'Transfer Bitcoin to our multi-sig custody wallet'
              },
              {
                step: '04',
                title: 'Receive INR',
                description: 'Get instant INR disbursal directly to your bank account'
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-bold text-bitcoin-orange/20 mb-4">{step.step}</div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
                {idx < 3 && (
                  <ArrowRight className="hidden md:block absolute -right-8 top-8 text-bitcoin-orange w-6 h-6" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Calculator */}
      <section id="calculator" className="py-20 px-4 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="gradient-text">Calculate</span> Your Loan
          </h2>

          <div className="bg-gradient-to-br from-gray-900 to-pledg-navy p-8 md:p-12 rounded-2xl border border-gray-800">
            <div className="space-y-8">
              {/* Loan Amount */}
              <div>
                <label className="block text-lg mb-4">
                  Loan Amount (INR)
                  <span className="float-right text-bitcoin-orange font-bold">
                    ₹{loanAmount.toLocaleString('en-IN')}
                  </span>
                </label>
                <input
                  type="range"
                  min="50000"
                  max="5000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-bitcoin-orange"
                />
                <div className="flex justify-between text-sm text-gray-400 mt-2">
                  <span>₹50K</span>
                  <span>₹50L</span>
                </div>
              </div>

              {/* Tenure */}
              <div>
                <label className="block text-lg mb-4">
                  Loan Tenure
                  <span className="float-right text-bitcoin-orange font-bold">
                    {tenure} months
                  </span>
                </label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  step="1"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-bitcoin-orange"
                />
                <div className="flex justify-between text-sm text-gray-400 mt-2">
                  <span>3 months</span>
                  <span>12 months</span>
                </div>
              </div>

              {/* Results */}
              <div className="grid md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-700">
                <div className="bg-black/30 p-6 rounded-xl">
                  <div className="text-gray-400 mb-2">Required BTC Collateral</div>
                  <div className="text-3xl font-bold text-bitcoin-orange">
                    {(loanAmount / 5000000).toFixed(4)} BTC
                  </div>
                  <div className="text-sm text-gray-500 mt-1">@ ₹50,00,000/BTC (60% LTV)</div>
                </div>
                <div className="bg-black/30 p-6 rounded-xl">
                  <div className="text-gray-400 mb-2">Monthly Interest Payment</div>
                  <div className="text-3xl font-bold text-bitcoin-orange">
                    ₹{calculateMonthlyPayment()}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">12% annual interest rate</div>
                </div>
              </div>

              <button className="w-full mt-8 px-8 py-4 bg-bitcoin-orange text-white rounded-lg text-lg font-semibold hover:bg-bitcoin-dark transition transform hover:scale-105">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section id="compliance" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="gradient-text">Fully Compliant</span> & Regulated
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-bitcoin-orange mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">RBI Digital Lending Compliance</h3>
                  <p className="text-gray-400">Operating under RBI Digital Lending Directions (2025) with full regulatory adherence.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-bitcoin-orange mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Licensed NBFC Partnership</h3>
                  <p className="text-gray-400">All loans disbursed through RBI-licensed NBFCs ensuring legal compliance.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-bitcoin-orange mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">LSP Registration</h3>
                  <p className="text-gray-400">Registered as Lending Service Provider (LSP) under RBI guidelines.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-bitcoin-orange mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">KYC & AML Compliance</h3>
                  <p className="text-gray-400">Complete KYC verification and Anti-Money Laundering protocols.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="w-6 h-6 text-bitcoin-orange mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Data Protection</h3>
                  <p className="text-gray-400">Bank-grade encryption and GDPR-compliant data handling.</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-pledg-navy p-8 rounded-2xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-6">Regulatory Framework</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <span className="text-gray-300">RBI Compliance</span>
                  <span className="text-green-400 font-semibold">✓ Verified</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <span className="text-gray-300">NBFC Partnership</span>
                  <span className="text-green-400 font-semibold">✓ Active</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <span className="text-gray-300">LSP Registration</span>
                  <span className="text-green-400 font-semibold">✓ Approved</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                  <span className="text-gray-300">Security Audit</span>
                  <span className="text-green-400 font-semibold">✓ Passed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-bitcoin-orange to-bitcoin-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Unlock Your Bitcoin's Value?
          </h2>
          <p className="text-xl mb-8">
            Get instant INR loans while keeping your Bitcoin investment intact.
          </p>
          <button className="px-8 py-4 bg-white text-bitcoin-orange rounded-lg text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
            Start Your Application
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-pledg-navy border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Bitcoin className="w-8 h-8 text-bitcoin-orange" />
                <span className="text-2xl font-bold gradient-text">Pledg</span>
              </div>
              <p className="text-gray-400">India's first Bitcoin-backed INR lending platform.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-bitcoin-orange transition">Features</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Calculator</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-bitcoin-orange transition">About Us</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Compliance</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-bitcoin-orange transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-bitcoin-orange transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Pledg. All rights reserved. Registered LSP under RBI guidelines.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
