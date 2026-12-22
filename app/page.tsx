"use client"

import type React from "react"
import { useState } from "react"
import {
  GraduationCap,
  Globe,
  Target,
  FileText,
  DollarSign,
  Plane,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Star,
  Award,
  Shield,
  Users,
  BookOpen,
  TrendingUp,
  Heart,
} from "lucide-react"

export default function ScholarshipGate() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    degree: "",
    message: "",
  })

  const whatsappNumber = "03145766372"
  const whatsappDisplay = "+92 314 5766372"

  const universities = [
    {
      name: "UC Berkeley",
      logo: "UCB",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ucberkeley-WzTCFaNhcMJ8GALiiw2RlrnOAfvVNo.jpg",
    },
    {
      name: "Yale University",
      logo: "Yale",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yleuniversity-90emmZOgbMAybIPKwYfw9KyknHX1lQ.webp",
    },
    {
      name: "Columbia University",
      logo: "Columbia",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/columbiauniversity-YZaFdDcE3oWNGnN9MafiAJzy1FCHeu.jpg",
    },
    {
      name: "UC San Diego",
      logo: "UCSD",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ucsndeigo-uRUkV2RZNVEwdX95NTMsNYCNsRHEdP.jpg",
    },
    {
      name: "Penn State",
      logo: "PSU",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pennstte-jEqvEiBXFWGbmMLbeO7LWCjxLYRNMs.jpg",
    },
    {
      name: "Rutgers",
      logo: "RUT",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rutgers-J1tFR10nJJc1459qZfcNtfCwEmSyKI.jpg",
    },
    {
      name: "UNC Chapel Hill",
      logo: "UNC",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unc_chpelhill-fO4bRllUbPLP3MqyfIMRFTSjb13Frc.jpg",
    },
    {
      name: "Virginia Tech",
      logo: "VT",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/virgini%20tech-bHRyRd2upz3HGK90MDCHpvJJ89v0AL.jpg",
    },
    {
      name: "University of Chicago",
      logo: "UChicago",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/universityofchicgo-eQb2NwMpGLq6ECSDqFPHi17L9z4z1O.jpg",
    },
  ]

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const message = `🎓 New Inquiry from Scholarship Gate%0A%0A👤 Name: ${formData.name}%0A📧 Email: ${formData.email}%0A📱 Phone: ${formData.phone}%0A🎯 Degree: ${formData.degree}%0A💬 Message: ${formData.message}`
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
    setFormData({ name: "", email: "", phone: "", degree: "", message: "" })
  }

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hi! I want to know more about Scholarship Gate services.`,
      "_blank",
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Enhanced Mobile */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-1.5 sm:p-2 rounded-lg shadow-lg">
                <GraduationCap className="w-5 sm:w-7 h-5 sm:h-7 text-white" />
              </div>
              <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Scholarship Gate
              </span>
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Home
              </a>
              <a href="#why-us" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Why Us
              </a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Services
              </a>
              <a href="#process" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Process
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Contact
              </a>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">WhatsApp</span>
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t">
              <nav className="flex flex-col space-y-3 pt-4">
                <a
                  href="#home"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Home
                </a>
                <a
                  href="#why-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Why Us
                </a>
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Services
                </a>
                <a
                  href="#process"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Process
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Contact
                </a>
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-center justify-center space-x-2 bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition w-full font-semibold"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section - Mobile Optimized */}
      <section
        id="home"
        className="pt-24 sm:pt-28 pb-12 sm:pb-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                Your Gateway to Top U.S. Universities
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Top U.S. Universities with{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Scholarships
                </span>
              </h1>
              <p className="text-sm sm:text-base lg:text-xl text-gray-700 leading-relaxed">
                We help <span className="font-semibold text-blue-600">BS and MS students</span> secure admits and
                scholarships at leading universities such as UC Berkeley, Yale University, Columbia University, UC San
                Diego, Penn State, Rutgers, Virginia Tech, UNC Chapel Hill, and the University of Chicago.
              </p>

              <div className="bg-white p-3 sm:p-6 rounded-2xl shadow-xl border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-lg flex items-center">
                  <Heart className="w-4 sm:w-5 h-4 sm:h-5 text-red-500 mr-2" />
                  Who We Help:
                </h3>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                    <span className="text-xs sm:text-base text-gray-700 font-medium">
                      BS Students (Undergraduate Applicants)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 bg-indigo-50 rounded-lg">
                    <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                    <span className="text-xs sm:text-base text-gray-700 font-medium">
                      MS Students (Graduate Applicants)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <a
                  href="#contact"
                  className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all text-center flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 text-xs sm:text-base"
                >
                  <span>Start Your Journey</span>
                  <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="bg-white text-blue-600 px-4 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all text-center shadow-md hover:shadow-lg transform hover:scale-105 text-xs sm:text-base"
                >
                  Get Free Profile Review
                </a>
              </div>
            </div>

            {/* Hero Image - Hidden on Mobile */}
            <div className="relative hidden sm:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop&q=80"
                  alt="Students on university campus"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Floating success card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 sm:p-6 rounded-2xl shadow-2xl max-w-xs border border-blue-100 hidden sm:block">
                <div className="flex items-start space-x-3">
                  <div className="bg-gradient-to-br from-green-400 to-green-600 p-3 rounded-xl flex-shrink-0">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">100% Success Rate</div>
                    <div className="text-sm text-gray-600">Independent Student-Focused Guidance</div>
                  </div>
                </div>
              </div>

              {/* Floating stats card */}
              <div className="absolute -top-6 -right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-indigo-100 hidden sm:block">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-blue-400 to-indigo-600 p-3 rounded-xl flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">$2M+</div>
                    <div className="text-sm text-gray-600">Scholarships Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Mobile Optimized */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {[
              { icon: Users, value: "500+", label: "Students Helped" },
              { icon: Award, value: "95%", label: "Success Rate" },
              { icon: DollarSign, value: "$2M+", label: "Scholarships Secured" },
              { icon: Globe, value: "50+", label: "Universities" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 w-12 sm:w-16 h-12 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-4 group-hover:scale-110 transition-transform shadow-md">
                  <stat.icon className="w-6 sm:w-8 h-6 sm:h-8 text-blue-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories - Universities - Mobile Optimized */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-white via-blue-50 to-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-16">
            <div className="inline-block bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-blue-200">
              Success Stories
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 sm:mb-4">
              Our Students Have Secured Admits at
            </h2>
            <p className="text-base sm:text-xl text-gray-600 font-medium">
              Top-tier institutions with generous scholarships
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {universities.map((uni, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 hover:-translate-y-3"
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* University Logo Section - Fixed square aspect ratio for equal image dimensions */}
                <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 w-full h-64 sm:h-72 flex items-center justify-center relative overflow-hidden">
                  {uni.image ? (
                    <img
                      src={uni.image || "/placeholder.svg"}
                      alt={uni.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <>
                      {/* Background decoration */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
                      </div>

                      <div className="relative z-10 text-center">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform">
                          <span className="text-white font-bold text-sm sm:text-base text-center px-2">{uni.logo}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* University Info Section */}
                <div className="p-4 sm:p-6 border-t border-gray-100 bg-white relative">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-2 text-center">
                    {uni.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium mb-4 text-center">Top-tier institution</p>

                  <div className="flex items-center justify-center space-x-2 text-blue-600 font-semibold text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Learn more</span>
                    <ChevronRight className="w-3 sm:w-4 h-3 sm:h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Hover shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500 transform -skew-x-12 group-hover:translate-x-full"></div>
              </div>
            ))}
          </div>

          {/* Additional info section */}
          <div className="mt-8 sm:mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 sm:p-12 text-white text-center shadow-xl">
            <h3 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-base sm:text-lg text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Our students have secured admits and scholarships at these prestigious institutions. Your success story
              could be next.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
            >
              <span>Get Your Free Profile Review</span>
              <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Scholarship Gate - Mobile Optimized */}
      <section id="why-us" className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-16">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Why Choose Us
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">Why Scholarship Gate?</h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Student-focused guidance with proven results
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              {
                icon: Shield,
                title: "Independent Guidance",
                desc: "We are not consultants and have no contracts with universities. Our advice is 100% student-focused.",
              },
              {
                icon: Award,
                title: "Proven Track Record",
                desc: "Students have secured admits and scholarships at top U.S. universities.",
              },
              {
                icon: Users,
                title: "Student-First Approach",
                desc: "Personalized guidance based on your profile, goals, and budget.",
              },
              {
                icon: CheckCircle,
                title: "End-to-End Support",
                desc: "From shortlisting to SOPs, applications, and visa interview prep.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-4 sm:p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all border-t-4 border-blue-600 group hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-12 sm:w-16 h-12 sm:h-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-md">
                  <item.icon className="w-6 sm:w-8 h-6 sm:h-8 text-blue-600" />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section - Mobile Optimized */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">Your Journey Awaits</h2>
            <p className="text-base sm:text-xl text-gray-600">Experience world-class education in the United States</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop&q=80"
                alt="Virginia Tech campus"
                className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 sm:p-6">
                <div className="text-white">
                  <h3 className="text-base sm:text-xl font-bold mb-1">Virginia Tech</h3>
                  <p className="text-xs sm:text-sm">Study at a prestigious engineering institution</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop&q=80"
                alt="Students studying together"
                className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 sm:p-6">
                <div className="text-white">
                  <h3 className="text-base sm:text-xl font-bold mb-1">Collaborative Learning</h3>
                  <p className="text-xs sm:text-sm">Join a diverse community of scholars</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80"
                alt="Graduation ceremony"
                className="w-full h-48 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 sm:p-6">
                <div className="text-white">
                  <h3 className="text-base sm:text-xl font-bold mb-1">Achieve Your Dreams</h3>
                  <p className="text-xs sm:text-sm">Graduate with confidence and success</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Mobile Optimized */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-16">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Success Stories
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-4">Student Success Stories</h2>
            <p className="text-base sm:text-xl text-blue-100">Hear from students who achieved their dreams</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
            {[
              {
                text: "With Scholarship Gate's help, I got into Rutgers with a 50% scholarship.",
                author: "Sarah M.",
                degree: "MS Student",
              },
              {
                text: "The team guided me step-by-step, and I successfully secured my admit at UC San Diego.",
                author: "Ahmed K.",
                degree: "BS Student",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white text-gray-900 p-4 sm:p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all hover:-translate-y-2"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-base sm:text-lg mb-4 sm:mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-10 sm:w-14 h-10 sm:h-14 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                    <Users className="w-5 sm:w-7 h-5 sm:h-7 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-base sm:text-lg">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{testimonial.degree}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services - Mobile Optimized */}
      <section id="services" className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-16">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Our Services
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">What We Do</h2>
            <p className="text-base sm:text-xl text-gray-600">Comprehensive support throughout your journey</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {[
              {
                icon: Target,
                title: "University Shortlisting",
                desc: "Tailored to your GPA, budget, and career goals",
              },
              { icon: FileText, title: "SOP & Essay Guidance", desc: "From structuring to final polish" },
              {
                icon: BookOpen,
                title: "Application Handling",
                desc: "Forms, documents, and deadlines managed smoothly",
              },
              { icon: DollarSign, title: "Scholarship & Funding", desc: "Maximize your chances of financial aid" },
              { icon: MessageCircle, title: "Visa Interview Prep", desc: "Mock sessions and confidence-building" },
              { icon: Plane, title: "Post-Admit Support", desc: "Housing, flights, and settling in the U.S." },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 sm:p-8 rounded-2xl hover:shadow-2xl transition-all border border-blue-100 group hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 w-10 sm:w-14 h-10 sm:h-14 rounded-xl flex items-center justify-center mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <service.icon className="w-5 sm:w-7 h-5 sm:h-7 text-white" />
                </div>
                <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{service.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process - Mobile Optimized */}
      <section id="process" className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-16">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              Our Process
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">How It Works</h2>
            <p className="text-base sm:text-xl text-gray-600">Simple 4-step process to your dream university</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {[
              { step: "01", title: "Profile Review", desc: "Submit your details for free evaluation" },
              {
                step: "02",
                title: "Customized Plan",
                desc: "Receive a shortlist of universities and SOP preparation support",
              },
              { step: "03", title: "Application Support", desc: "Apply on time with professional guidance" },
              {
                step: "04",
                title: "Scholarship + Visa Prep",
                desc: "Secure funding and prepare confidently for your visa interview",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group hover:-translate-y-2">
                  <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white w-12 sm:w-16 h-12 sm:h-16 rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-bold mb-4 sm:mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 text-center">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-base text-gray-600 text-center leading-relaxed">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-8 h-8 text-blue-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement - Mobile Optimized */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4 sm:mb-6">Our Mission</h2>
          <p className="text-lg sm:text-2xl leading-relaxed font-light">
            At Scholarship Gate, our mission is simple: To help you get into the university you deserve with
            scholarships.
          </p>
        </div>
      </section>

      {/* Contact Section - Mobile Optimized */}
      <section id="contact" className="py-12 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-12">
            <div className="space-y-6 sm:space-y-8">
              <div>
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
                  Get In Touch
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-6">
                  Get Your Free Profile Review
                </h2>
                <p className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8">
                  Start your journey to a top U.S. university with a scholarship. Contact us today!
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-2 sm:p-3 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0">
                    <Phone className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Phone</h3>
                    <p className="text-sm sm:text-base text-gray-600">{whatsappDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-2 sm:p-3 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0">
                    <Mail className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Email</h3>
                    <p className="text-sm sm:text-base text-gray-600">ajarahmed13@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-2 sm:p-3 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0">
                    <MapPin className="w-5 sm:w-6 h-5 sm:h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Location</h3>
                    <p className="text-sm sm:text-base text-gray-600">Lahore, Pakistan</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center space-x-2 sm:space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 sm:px-6 py-4 sm:py-5 rounded-xl hover:from-green-600 hover:to-green-700 transition-all font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <MessageCircle className="w-5 sm:w-6 h-5 sm:h-6" />
                <span>Chat on WhatsApp Now</span>
              </button>

              <div className="hidden lg:block rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&q=80"
                  alt="Student consultation"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-8 rounded-2xl shadow-2xl border border-blue-100">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Send Us Your Details</h3>
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm sm:text-base"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm sm:text-base"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm sm:text-base"
                    placeholder="+92 300 1234567"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Degree Level *</label>
                  <select
                    required
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm sm:text-base"
                  >
                    <option value="">Select your degree</option>
                    <option value="BS">BS (Undergraduate)</option>
                    <option value="MS">MS (Graduate)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                    Message (Optional)
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none text-sm sm:text-base"
                    placeholder="Tell us about your goals..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 sm:py-4 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all text-base sm:text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Submit & Get Free Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Mobile Optimized */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-1.5 sm:p-2 rounded-lg shadow-lg">
                  <GraduationCap className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold">Scholarship Gate</span>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                Your gateway to top U.S. universities with scholarships.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-white transition-colors">
                    Why Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li>University Shortlisting</li>
                <li>SOP Guidance</li>
                <li>Application Support</li>
                <li>Scholarship Guidance</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 sm:mb-4 text-base sm:text-lg">Connect With Us</h4>
              <button
                onClick={handleWhatsAppClick}
                className="bg-gradient-to-r from-green-500 to-green-600 px-4 sm:px-5 py-2 sm:py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-110 animate-bounce text-sm sm:text-base"
                aria-label="Contact on WhatsApp"
              >
                <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-base">
            <p>
              &copy; 2025 Scholarship Gate. All rights reserved. Helping students achieve their U.S. university dreams.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button - Mobile Optimized */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 bg-gradient-to-r from-green-500 to-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl hover:from-green-600 hover:to-green-700 transition-all z-50 hover:scale-110 animate-bounce"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-6 sm:w-7 h-6 sm:h-7" />
      </button>
    </div>
  )
}
