"use client";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Star, Users, Zap, Shield, Globe, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ResizableNavbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/ResizableNavbar";
import { useState } from "react";

// This page uses client-side features for the resizable navbar
export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Features",
      link: "#features",
    },
    {
      name: "Testimonials",
      link: "#testimonials",
    },
    {
      name: "Pricing",
      link: "#pricing",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Resizable Navigation Header */}
      <ResizableNavbar>
          {/* Desktop Navigation */}
          <NavBody>
           <Link href="/" className="relative z-20 mr-4 flex items-center space-x-3 px-2 py-1">
             <div className="relative">
               <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                 <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
                   <div className="w-3 h-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-sm"></div>
                 </div>
               </div>
               <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
             </div>
             <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">AiPrep 2.0</span>
           </Link>
            <NavItems items={navItems} />
            <div className="flex items-center gap-4">
            <NavbarButton variant="primary">Get Started</NavbarButton>
            </div>
          </NavBody>

          {/* Mobile Navigation */}
          <MobileNav>
            <MobileNavHeader>
             <Link href="/" className="relative z-20 mr-4 flex items-center space-x-3 px-2 py-1">
               <div className="relative">
                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                   <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                     <div className="w-2 h-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-sm"></div>
                   </div>
                 </div>
                 <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
               </div>
               <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">AiPrep 2.0</span>
             </Link>
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>

            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-muted-foreground hover:text-foreground transition-colors block py-2"
                >
                  <span className="block">{item.name}</span>
                </a>
              ))}
            <div className="flex w-full flex-col gap-4 mt-6">
                <NavbarButton
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="primary"
                  className="w-full"
                >
                Get Started
                </NavbarButton>
              </div>
            </MobileNavMenu>
          </MobileNav>
      </ResizableNavbar>

        {/* Hero Section with Creative Animations */}
        <section className="pt-2 pb-20 px-4 relative overflow-hidden">
          <div className="mx-auto max-w-7xl">
            {/* Animated Background Code Elements */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Floating Code Snippets */}
              <div className="absolute top-20 left-10 opacity-20" style={{ animation: 'float 4s ease-in-out infinite' }}>
                <div className="bg-gray-800 text-green-400 p-4 rounded-lg font-mono text-xs rotate-[-10deg]">
                  <div>const learn = () =&gt; {`{`}</div>
                  <div className="ml-4">return knowledge++;</div>
                  <div>{`}`};</div>
                </div>
              </div>
              
              <div className="absolute top-40 right-20 opacity-20" style={{ animation: 'float 5s ease-in-out infinite 1s' }}>
                <div className="bg-gray-800 text-blue-400 p-4 rounded-lg font-mono text-xs rotate-[15deg]">
                  <div>class AI_Tutor {`{`}</div>
                  <div className="ml-4">adapt();</div>
                  <div className="ml-4">teach();</div>
                  <div>{`}`}</div>
                </div>
              </div>
              
              <div className="absolute bottom-40 left-32 opacity-20" style={{ animation: 'float 6s ease-in-out infinite 2s' }}>
                <div className="bg-gray-800 text-purple-400 p-4 rounded-lg font-mono text-xs rotate-[5deg]">
                  <div>&lt;Brain&gt;</div>
                  <div className="ml-4">&lt;Neural /&gt;</div>
                  <div>&lt;/Brain&gt;</div>
                </div>
              </div>
              
              {/* Animated Dots Grid */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${Math.random() * 2 + 2}s`
                    }}
                  />
                ))}
              </div>
            </div>
            
            {/* Centered Hero Container with Enhanced Design */}
            <div className="relative bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 rounded-3xl shadow-xl border border-gray-200/50 min-h-[80vh] mx-2 flex items-center justify-center overflow-hidden">
              {/* Animated Gradient Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" style={{ animation: 'gradientShift 8s ease-in-out infinite' }}></div>
              </div>
              
              {/* Floating Particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left: `${i * 20 + 10}%`,
                      animation: `floatUp 8s linear infinite ${i * 0.5}s`
                    }}
                  >
                    <div className="w-2 h-2 bg-yellow-400 rounded-full opacity-60"></div>
                  </div>
                ))}
              </div>
              
              <div className="relative text-center max-w-4xl px-8 py-16 lg:px-16 lg:py-24 z-10">
              <div className="space-y-8">
                  <div className="inline-flex items-center rounded-full border px-6 py-2 text-sm bg-white/90 backdrop-blur shadow-sm" style={{ animation: 'bounce 3s ease-in-out infinite' }}>
                    <Sparkles className="mr-2 h-4 w-4 text-yellow-600" style={{ animation: 'spin 3s linear infinite' }} />
                  <span>Trusted by industries across India</span>
                </div>
                  
                  <div className="relative">
                    {/* Animated Background Text */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-5">
                      <span className="text-[200px] font-bold animate-pulse">AI</span>
                    </div>
                    
                    <h1 className="relative text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight text-gray-900" style={{ animation: 'fadeInUp 1s ease-out' }}>
                      World's First Tutor
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 mt-2" style={{ animation: 'gradientText 3s ease-in-out infinite' }}>
                        with AI based learning
                      </span>
                </h1>
                  </div>
                  
                  <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mt-6" style={{ animation: 'fadeInUp 1s ease-out 0.3s both' }}>
                    Experience personalized learning like never.
                    <span className="block mt-2">Transform your educational journey with intelligent, interactive, and engaging lessons.</span>
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8" style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}>
                    <Button size="lg" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg transform transition-all hover:scale-105 hover:shadow-2xl">
                      Start Learning Now
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </Button>
                    <Button size="lg" className="bg-white/80 backdrop-blur hover:bg-white text-gray-800 border-2 border-gray-300 px-8 py-4 text-lg transform transition-all hover:scale-105 hover:shadow-xl">
                      Watch Demo
                  </Button>
                </div>
                    
                  {/* Animated Stats */}
                  <div className="flex items-center justify-center gap-8 pt-8" style={{ animation: 'fadeInUp 1s ease-out 0.9s both' }}>
                    <div className="text-center group cursor-pointer">
                      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 group-hover:scale-110 transition-transform">
                        10K+
              </div>
                      <div className="text-sm text-gray-600">Active Learners</div>
              </div>
                    <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
                    <div className="text-center group cursor-pointer">
                      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 group-hover:scale-110 transition-transform">
                        95%
            </div>
                      <div className="text-sm text-gray-600">Success Rate</div>
          </div>
                    <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
                    <div className="text-center group cursor-pointer">
                      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-orange-600 group-hover:scale-110 transition-transform">
                        24/7
              </div>
                      <div className="text-sm text-gray-600">AI Support</div>
          </div>
              </div>
                </div>
                </div>
                
              {/* Corner Code Decorations */}
              <div className="absolute top-4 left-4 text-gray-400 font-mono text-xs opacity-30">
                &lt;learn&gt;
                </div>
              <div className="absolute bottom-4 right-4 text-gray-400 font-mono text-xs opacity-30">
                &lt;/learn&gt;
              </div>
              </div>
            </div>
          
          {/* CSS Animations */}
          <style jsx>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px) rotate(var(--rotation)); }
              50% { transform: translateY(-20px) rotate(var(--rotation)); }
            }
            @keyframes floatUp {
              0% { transform: translateY(100vh) translateX(0); opacity: 0; }
              10% { opacity: 0.6; }
              90% { opacity: 0.6; }
              100% { transform: translateY(-100vh) translateX(100px); opacity: 0; }
            }
            @keyframes gradientShift {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
            @keyframes gradientText {
              0%, 100% { opacity: 1; filter: hue-rotate(0deg); }
              50% { opacity: 0.9; filter: hue-rotate(30deg); }
            }
            @keyframes bounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-10px); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(30px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </section>

      {/* AI Learning Features Section - Redesigned */}
      <section id="features" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center space-y-4 mb-16">
            <span className="inline-block px-6 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 border border-blue-100">
              ✨ AI-Powered Features
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Everything You Need to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                Master Any Subject
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI tutor adapts to your learning style, providing personalized lessons, instant feedback, and comprehensive progress tracking all in one intelligent platform.
            </p>
                  </div>

          {/* Feature Cards Grid - AI Learning Theme */}
          <div className="space-y-8">
            {/* First Row - Wide left, Narrow right */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Card - Adaptive Learning (2/3 width) */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Adaptive AI Learning</h3>
                  </div>
                  <p className="text-gray-600">
                    Our AI analyzes your learning patterns in real-time, adjusting difficulty and pace to match your unique needs.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-6 h-[250px] relative overflow-hidden">
                  {/* Neural Network Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 400 200">
                      {/* Neural Network Nodes */}
                      {[...Array(3)].map((_, layer) => (
                        [...Array(4)].map((_, node) => (
                          <g key={`${layer}-${node}`}>
                            <circle
                              cx={100 + layer * 100}
                              cy={50 + node * 35}
                              r="8"
                              fill="url(#gradient)"
                              className="animate-pulse"
                              style={{ animationDelay: `${layer * 0.2 + node * 0.1}s` }}
                            />
                            {layer < 2 && [...Array(4)].map((_, nextNode) => (
                              <line
                                key={`line-${layer}-${node}-${nextNode}`}
                                x1={100 + layer * 100}
                                y1={50 + node * 35}
                                x2={200 + layer * 100}
                                y2={50 + nextNode * 35}
                                stroke="url(#gradient)"
                                strokeWidth="0.5"
                                opacity="0.3"
                                className="animate-pulse"
                                style={{ animationDelay: `${layer * 0.3 + node * 0.1}s` }}
                              />
                            ))}
                          </g>
                        ))
                      ))}
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#A855F7" />
                        </linearGradient>
                      </defs>
                    </svg>
                    </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-700">AI Active</span>
                  </div>
                </div>
              </div>

              {/* Right Card - Instant Feedback (1/3 width) */}
              <div className="lg:col-span-1 bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Instant Feedback</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Get real-time corrections and explanations as you learn.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 h-[250px] relative overflow-hidden">
                  {/* Live Feedback Animation */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3">
                    <div className="relative w-full max-w-[180px]">
                      <div className="bg-white rounded-lg p-3 shadow-md" style={{ animation: 'slideIn 2s ease-in-out infinite' }}>
                        <div className="text-xs font-mono text-gray-600">2 + 2 = ?</div>
                      </div>
                      <div className="absolute top-12 left-4 bg-green-100 rounded-lg p-2 shadow-md" style={{ animation: 'slideIn 2s ease-in-out infinite 0.5s' }}>
                        <div className="text-xs font-mono text-green-600">✓ 4</div>
                    </div>
                      <div className="absolute top-24 left-8 bg-blue-100 rounded-lg p-2 shadow-md" style={{ animation: 'slideIn 2s ease-in-out infinite 1s' }}>
                        <div className="text-xs text-blue-600">Great job! 🎉</div>
                  </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Second Row - Narrow left, Wide right */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Card - Progress Tracking (1/3 width) */}
              <div className="lg:col-span-1 bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Progress Analytics</h3>
                  </div>
                    <p className="text-gray-600 text-sm">
                    Track your learning journey with detailed insights and achievements.
                    </p>
                  </div>
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 h-[250px] relative overflow-hidden">
                  {/* Progress Chart Animation */}
                  <div className="absolute inset-0 flex flex-col justify-center p-6">
                    {/* Chart Title */}
                   
                    
                    {/* Animated Bars */}
                    <div className="flex items-end justify-between h-24 mb-4">
                      {[
                        { day: 'M', height: 40, delay: '0s' },
                        { day: 'T', height: 65, delay: '0.1s' },
                        { day: 'W', height: 45, delay: '0.2s' },
                        { day: 'T', height: 80, delay: '0.3s' },
                        { day: 'F', height: 55, delay: '0.4s' },
                        { day: 'S', height: 90, delay: '0.5s' },
                        { day: 'S', height: 75, delay: '0.6s' }
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div
                            className="w-6 bg-gradient-to-t from-orange-500 to-red-500 rounded-t mb-1 transition-all duration-1000"
                            style={{
                              height: `${item.height}%`,
                              animation: `growUp 1s ease-out ${item.delay} both`
                            }}
                          ></div>
                          <div className="text-xs text-gray-500">{item.day}</div>
                </div>
                      ))}
                    </div>
                    
                    {/* Progress Stats */}
                    <div className="flex justify-between items-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-orange-600">85%</div>
                        <div className="text-xs text-gray-600">Completed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-red-600">12h</div>
                        <div className="text-xs text-gray-600">This Week</div>
                      </div>
                    </div>
                    
                    {/* Animated Progress Ring */}
                    <div className="absolute top-4 left-4">
                      <svg className="w-12 h-12 transform -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          className="text-orange-200"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 20}`}
                          strokeDashoffset={`${2 * Math.PI * 20 * (1 - 0.85)}`}
                          className="text-orange-500 transition-all duration-1000 ease-out"
                          style={{ animation: 'drawCircle 2s ease-out 0.5s both' }}
                        />
                      </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-orange-600">85%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-sm font-medium text-gray-700">+23% This Week</span>
                  </div>
                </div>
              </div>

              {/* Right Card - Interactive Lessons (2/3 width) */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Interactive Multi-Format Learning</h3>
                  </div>
                  <p className="text-gray-600">
                    Learn through videos, quizzes, coding exercises, and interactive simulations tailored to your subject.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 h-[250px] relative overflow-hidden">
                  {/* Interactive Content Grid */}
                  <div className="absolute inset-0 grid grid-cols-4 gap-3 p-6">
                    {[
                      { icon: '📹', label: 'Video', delay: '0s' },
                      { icon: '📝', label: 'Quiz', delay: '0.1s' },
                      { icon: '💻', label: 'Code', delay: '0.2s' },
                      { icon: '🎮', label: 'Game', delay: '0.3s' },
                      { icon: '📊', label: 'Chart', delay: '0.4s' },
                      { icon: '🔬', label: 'Lab', delay: '0.5s' },
                      { icon: '📚', label: 'Read', delay: '0.6s' },
                      { icon: '🎨', label: 'Draw', delay: '0.7s' }
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-white/80 backdrop-blur rounded-xl flex flex-col items-center justify-center p-3 hover:scale-110 transition-transform cursor-pointer"
                        style={{
                          animation: `fadeInScale 0.5s ease-out ${item.delay} both`
                        }}
                      >
                        <div className="text-2xl mb-1">{item.icon}</div>
                        <div className="text-xs text-gray-600">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          
            </div>
        
        {/* Custom CSS for animations */}
        <style jsx>{`
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          @keyframes slideIn {
            0% { opacity: 0; transform: translateX(-20px); }
            20% { opacity: 1; transform: translateX(0); }
            80% { opacity: 1; transform: translateX(0); }
            100% { opacity: 0; transform: translateX(20px); }
          }
          @keyframes growUp {
            from { height: 0; opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes fadeInScale {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes drawCircle {
            from { stroke-dashoffset: ${2 * Math.PI * 20}; }
            to { stroke-dashoffset: ${2 * Math.PI * 20 * (1 - 0.85)}; }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `}</style>
        </section>

       {/* Benefits Section - Innovative Timeline Design */}
       <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
         {/* Animated Background Elements */}
         <div className="absolute inset-0">
           {/* Floating Circles */}
           {[...Array(15)].map((_, i) => (
             <div
               key={i}
               className="absolute rounded-full bg-gradient-to-br from-yellow-400/10 to-orange-500/10 animate-pulse"
               style={{
                 width: `${Math.random() * 100 + 50}px`,
                 height: `${Math.random() * 100 + 50}px`,
                 left: `${Math.random() * 100}%`,
                 top: `${Math.random() * 100}%`,
                 animationDelay: `${Math.random() * 3}s`,
                 animationDuration: `${Math.random() * 3 + 2}s`,
               }}
             />
           ))}
           
           {/* Grid Pattern */}
           <div className="absolute inset-0 opacity-5">
             <div className="w-full h-full" style={{
               backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)',
               backgroundSize: '50px 50px'
             }} />
           </div>
         </div>

         <div className="container mx-auto max-w-7xl relative z-10">
           {/* Header */}
           <div className="text-center mb-12 lg:mb-20">
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 px-4">
                BENEFITS OF AI TUTOR LEARNING
             </h2>
             <div className="flex justify-center items-center gap-4">
               <div className="w-8 lg:w-16 h-px bg-gradient-to-r from-transparent to-yellow-500"></div>
               <div className="w-3 h-3 lg:w-4 lg:h-4 bg-yellow-500 rotate-45"></div>
               <div className="w-8 lg:w-16 h-px bg-gradient-to-l from-transparent to-yellow-500"></div>
             </div>
           </div>

           {/* Responsive Benefits Layout */}
           <div className="relative">
             {/* Central Vertical Line - Hidden on mobile */}
             <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-500 via-orange-500 to-yellow-600"></div>
             
             {/* Mobile: Simple stacked layout, Desktop: Timeline layout */}
             <div className="space-y-16 lg:space-y-32">
               {/* Benefit 1 - Peace of Mind */}
               <div className="relative">
                 {/* Mobile Layout */}
                 <div className="lg:hidden">
                   <div className="text-center mb-8">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mb-6">
                       <Shield className="w-8 h-8 text-white" />
                     </div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">Personalized Learning</h3>
                     <p className="text-base text-gray-600 leading-relaxed px-4">
                        Our AI tutor adapts to your unique learning style and pace, creating a personalized educational experience that maximizes your understanding and retention. Every lesson is tailored specifically for you.
                     </p>
                   </div>
                   <div className="flex justify-center">
                     <div className="w-80 max-w-full h-24 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="grid grid-cols-3 gap-2">
                           {[...Array(9)].map((_, i) => (
                             <div key={i} className="w-3 h-3 bg-green-400 rounded animate-pulse opacity-70" style={{ animationDelay: `${i * 0.1}s` }} />
                           ))}
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Desktop Layout */}
                 <div className="hidden lg:flex lg:items-center">
                   {/* Left Content */}
                   <div className="w-1/2 pr-16 text-right">
                     <div className="inline-block">
                        <h3 className="text-3xl font-bold mb-6 text-gray-900">Personalized Learning</h3>
                       <p className="text-lg text-gray-600 leading-relaxed max-w-lg ml-auto">
                          Our AI tutor adapts to your unique learning style and pace, creating a personalized educational experience that maximizes your understanding and retention. Every lesson is tailored specifically for you.
                       </p>
                     </div>
                   </div>
                   
                   {/* Center Icon */}
                   <div className="absolute left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                     <Shield className="w-10 h-10 text-white" />
                   </div>
                   
                   {/* Right Visual */}
                   <div className="w-1/2 pl-16">
                     <div className="relative">
                       <div className="w-64 h-32 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
                         <div className="absolute inset-0 flex items-center justify-center">
                           <div className="grid grid-cols-3 gap-2">
                             {[...Array(9)].map((_, i) => (
                               <div key={i} className="w-4 h-4 bg-green-400 rounded animate-pulse opacity-70" style={{ animationDelay: `${i * 0.1}s` }} />
                             ))}
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>

               {/* Benefit 2 - Saves Time */}
               <div className="relative">
                 {/* Mobile Layout */}
                 <div className="lg:hidden">
                   <div className="text-center mb-8">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-6">
                       <Zap className="w-8 h-8 text-white" />
                     </div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">24/7 Availability</h3>
                     <p className="text-base text-gray-600 leading-relaxed px-4">
                        Learn anytime, anywhere with our AI tutor that never sleeps. Whether it's 3 AM or during your lunch break, get instant help, explanations, and guidance whenever you need it. No scheduling conflicts or waiting times.
                     </p>
                   </div>
                   <div className="flex justify-center">
                     <div className="w-80 max-w-full h-24 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg relative">
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="relative">
                           <div className="w-12 h-12 border-4 border-blue-500 rounded-full animate-spin"></div>
                           <Zap className="absolute inset-0 m-auto w-6 h-6 text-blue-500" />
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Desktop Layout */}
                 <div className="hidden lg:flex lg:items-center">
                   {/* Left Visual */}
                   <div className="w-1/2 pr-16 flex justify-end">
                     <div className="relative">
                       <div className="w-64 h-32 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
                         <div className="absolute inset-0 flex items-center justify-center">
                           <div className="relative">
                             <div className="w-16 h-16 border-4 border-blue-500 rounded-full animate-spin"></div>
                             <Zap className="absolute inset-0 m-auto w-8 h-8 text-blue-500" />
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                   
                   {/* Center Icon */}
                   <div className="absolute left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                     <Zap className="w-10 h-10 text-white" />
                   </div>
                   
                   {/* Right Content */}
                   <div className="w-1/2 pl-16">
                     <div className="inline-block">
                        <h3 className="text-3xl font-bold mb-6 text-gray-900">24/7 Availability</h3>
                       <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                          Learn anytime, anywhere with our AI tutor that never sleeps. Whether it's 3 AM or during your lunch break, get instant help, explanations, and guidance whenever you need it. No scheduling conflicts or waiting times.
                       </p>
                     </div>
                   </div>
                 </div>
               </div>

               {/* Benefit 3 - Expert Advice */}
               <div className="relative">
                 {/* Mobile Layout */}
                 <div className="lg:hidden">
                   <div className="text-center mb-8">
                     <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full mb-6">
                       <Users className="w-8 h-8 text-white" />
                     </div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">Accelerated Progress</h3>
                     <p className="text-base text-gray-600 leading-relaxed px-4">
                        Learn 3x faster with our AI-powered approach that identifies knowledge gaps, optimizes learning paths, and provides targeted practice. Achieve your learning goals in record time with better retention.
                     </p>
                   </div>
                   <div className="flex justify-center">
                     <div className="w-80 max-w-full h-24 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg relative">
                       <div className="absolute inset-0 flex items-center justify-center">
                         <div className="flex space-x-2">
                           {[Users, Star, Check].map((Icon, i) => (
                             <div key={i} className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}>
                               <Icon className="w-4 h-4 text-orange-500" />
                             </div>
                           ))}
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Desktop Layout */}
                 <div className="hidden lg:flex lg:items-center">
                   {/* Left Content */}
                   <div className="w-1/2 pr-16 text-right">
                     <div className="inline-block">
                        <h3 className="text-3xl font-bold mb-6 text-gray-900">Accelerated Progress</h3>
                       <p className="text-lg text-gray-600 leading-relaxed max-w-lg ml-auto">
                          Learn 3x faster with our AI-powered approach that identifies knowledge gaps, optimizes learning paths, and provides targeted practice. Achieve your learning goals in record time with better retention.
                       </p>
                     </div>
                   </div>
                   
                   {/* Center Icon */}
                   <div className="absolute left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full flex items-center justify-center border-4 border-white shadow-2xl">
                     <Users className="w-10 h-10 text-white" />
                   </div>
                   
                   {/* Right Visual */}
                   <div className="w-1/2 pl-16">
                     <div className="relative">
                       <div className="w-64 h-32 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
                         <div className="absolute inset-0 flex items-center justify-center">
                           <div className="flex space-x-2">
                             {[Users, Star, Check].map((Icon, i) => (
                               <div key={i} className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}>
                                 <Icon className="w-6 h-6 text-orange-500" />
                               </div>
                             ))}
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>

           
         </div>
       </section>

       {/* Support Services Section */}
       <section className="py-20 px-4 bg-gradient-to-br  to-cyan-50 relative overflow-hidden">
         {/* Background Pattern */}
         
         
         <div className="container mx-auto max-w-7xl relative z-10">
           {/* Header */}
           
              
           {/* Services Grid */}
          

           {/* Call to Action */}
                <div className="text-center">
             <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 border border-gray-200 shadow-xl max-w-4xl mx-auto">
               <h3 className="text-3xl font-bold mb-6 text-gray-900">Need Support for Your Printing Equipment?</h3>
               <p className="text-gray-600 mb-8 text-xl leading-relaxed">
                 Contact our expert team for personalized support solutions tailored to your specific requirements.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold group">
                   Contact Support Team
                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                 </Button>
                 <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                   Schedule Maintenance
                 </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
      <footer className="border-t py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
              <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Roadmap</a></li>
              </ul>
              </div>
              <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Templates</a></li>
                </ul>
              </div>
              <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Licenses</a></li>
                </ul>
              </div>
            </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Brand. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">GitHub</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
            </div>
          </div>
        </footer>
      </div>
  );
}