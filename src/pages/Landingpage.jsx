import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRocket, FaUserTie, FaSearch, FaClipboardCheck, FaRobot, FaChartLine, FaCheckCircle } from 'react-icons/fa';
import { BsLightningChargeFill, BsPersonCheckFill } from 'react-icons/bs';
import { MdWork } from 'react-icons/md';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';



const Landingpage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl lg:text-7xl font-extrabold text-primary-dark mb-6 tracking-tight leading-tight"
          >
            Hire & Get Hired <br />
            <span className="text-primary">Faster with AI</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            AI-powered resume screening, role-based interviews, and smart candidate evaluation — all in one platform.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/signup" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
              Get Started
            </Link>
            <Link to="/signin" className="bg-white text-primary-dark border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-primary hover:text-primary transition-all duration-300">
              Sign In
            </Link>
          </motion.div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 pointer-events-none">
            <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-dark mb-4">How It Works</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-100 -z-0"></div>

            {[
              {
                icon: MdWork,
                title: "1. Post or Apply",
                desc: "Recruiters post roles. Job seekers apply using a single resume."
              },
              {
                icon: FaRobot,
                title: "2. AI Analyzes Resume",
                desc: "Our AI understands skills, experience, and role fit using RAG."
              },
              {
                icon: FaChartLine,
                title: "3. AI Interview & Insights",
                desc: "Candidates take AI interviews and get detailed feedback."
              }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-gray-50 p-8 rounded-2xl text-center relative z-10 hover:shadow-lg transition-shadow duration-300 border border-gray-100 group"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-primary text-3xl border border-gray-100 group-hover:scale-110 transition-transform duration-300">
                  <step.icon />
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Recruiters & Job Seekers */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* For Recruiters */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
                  <FaUserTie size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary-dark">For Recruiters</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "AI-powered resume screening",
                  "Automated candidate ranking",
                  "Role-specific AI interviews",
                  "Faster, unbiased hiring"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-lg">
                    <FaCheckCircle className="text-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* For Job Seekers */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-green-50 rounded-2xl text-green-600">
                  <BsPersonCheckFill size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary-dark">For Job Seekers</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "One-click job applications",
                  "Resume-aware AI interviews",
                  "Skill gap analysis",
                  "Actionable interview feedback"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-lg">
                    <FaCheckCircle className="text-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* AI Interviews That Feel Human */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-dark mb-6">
                AI Interviews That <span className="text-primary">Feel Human</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our AI asks smart, contextual questions based on resumes, job descriptions, and real-world scenarios.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Resume-aware Questions", icon: FaSearch, color: "bg-purple-100 text-purple-600" },
                  { title: "Real-time Evaluation", icon: BsLightningChargeFill, color: "bg-yellow-100 text-yellow-600" },
                  { title: "Structured Feedback", icon: FaClipboardCheck, color: "bg-pink-100 text-pink-600" }
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300 border border-transparent hover:border-gray-100">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${feature.color}`}>
                      <feature.icon size={20} />
                    </div>
                    <span className="text-lg font-semibold text-gray-800">{feature.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-full blur-3xl -z-10"></div>
              <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-800 relative">
                {/* Mock Chat Interface */}
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">AI</div>
                    <div className="bg-gray-800 p-3 rounded-2xl rounded-tl-none text-gray-200 text-sm max-w-[85%] leading-relaxed">
                      Based on your experience with React, how would you optimize a large list rendering?
                    </div>
                  </div>
                  <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold">You</div>
                    <div className="bg-primary/20 p-3 rounded-2xl rounded-tr-none text-gray-200 text-sm max-w-[85%] leading-relaxed">
                      I would use windowing or virtualization techniques like react-window to only render items currently in the viewport.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">AI</div>
                    <div className="bg-gray-800 p-3 rounded-2xl rounded-tl-none text-gray-200 text-sm max-w-[85%] leading-relaxed">
                      Excellent. Can you explain how that impacts the DOM and memory usage?
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-dark text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Ready to Experience Smarter Hiring?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join HireWise AI and transform the way hiring and interviews work.
          </p>
          <Link to="/signup" className="inline-flex items-center gap-2 bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            <FaRocket />
            Create Free Account
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Landingpage;
