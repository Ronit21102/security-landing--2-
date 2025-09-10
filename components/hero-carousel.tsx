"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Shield,
  Users,
  Award,
  Clock,
} from "lucide-react";

const slides = [
  {
    title: "BHOOMI SERVICES AND SECURITY LTD.",
    subtitle: "Professional Security Solutions Since 2017",
    description:
      "Our Group was founded in 2017 with intense focus on pioneering Security Guarding and Manpower Solutions.",
    image: "/security-guards-in-uniform-professional-setting.jpg",
    cta: "Get Security Quote",
    stats: { years: "23+", clients: "500+", guards: "2000+" },
  },
  {
    title: "TRUSTED BY GOVERNMENT AGENCIES",
    subtitle: "Serving Indian Army, Navy, Air Force & Railways",
    description:
      "We have continuously built our capability acquiring trust of celebrated government agencies and corporate clients.",
    image: "/professional-security-team-underwater-training-exe.jpg",
    cta: "View Our Clients",
    stats: { projects: "1000+", coverage: "24/7", rating: "5 Star" },
  },
  {
    title: "24/7 SECURITY MONITORING",
    subtitle: "Round-the-Clock Protection Services",
    description:
      "Professional surveillance and monitoring services to keep your assets and personnel safe at all times.",
    image: "/security-guards-in-uniform-professional-setting.jpg",
    cta: "Learn More",
    stats: { response: "< 5min", locations: "50+", uptime: "99.9%" },
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Increased timer to 6 seconds for better readability

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900 text-white overflow-hidden min-h-[700px]">
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60 dark:from-black/80 dark:via-black/60 dark:to-black/80"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.3),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.4),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(234,179,8,0.2),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(234,179,8,0.3),transparent_50%)]"></div>

      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
            index === currentSlide
              ? "opacity-30 dark:opacity-20 scale-105"
              : "opacity-0 scale-100"
          }`}
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
      ))}

      {/* Content */}
      <div className="relative container mx-auto px-4 min-h-[700px] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="max-w-2xl">
            <Badge className="mb-6 bg-gradient-to-r from-blue-500/30 to-yellow-500/30 dark:from-blue-400/40 dark:to-yellow-400/40 text-black border-blue-400/50 dark:border-blue-300/60 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              ✨ WELCOME TO BSSL
            </Badge>

            <div className="transition-all duration-700 ease-out transform">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight text-white drop-shadow-lg">
                {slides[currentSlide].title}
              </h1>
              <h2 className="text-xl lg:text-2xl font-semibold mb-6 text-blue-200 dark:text-blue-100">
                {slides[currentSlide].subtitle}
              </h2>
              <p className="text-lg lg:text-xl mb-8 text-blue-100 dark:text-blue-50 leading-relaxed">
                {slides[currentSlide].description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex items-center space-x-3 bg-white/10 dark:bg-white/15 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/20 dark:border-white/30">
                <div className="w-10 h-10 bg-blue-500/20 dark:bg-blue-400/30 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-300 dark:text-blue-200" />
                </div>
                <div>
                  <p className="text-sm text-blue-200 dark:text-blue-100">
                    Call us
                  </p>
                  <p className="font-semibold text-white">+91 6392883790</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white/10 dark:bg-white/15 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/20 dark:border-white/30">
                <div className="w-10 h-10 bg-yellow-500/20 dark:bg-yellow-400/30 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-yellow-300 dark:text-yellow-200" />
                </div>
                <div>
                  <p className="text-sm text-blue-200 dark:text-blue-100">
                    Email us
                  </p>
                  <p className="font-semibold text-white">bhoomi@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 dark:from-yellow-400 dark:to-yellow-500 dark:hover:from-yellow-500 dark:hover:to-yellow-600 text-black font-bold px-8 py-4 text-lg shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                {slides[currentSlide].cta}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 dark:border-white/40 text-white hover:bg-white hover:text-blue-900 dark:hover:bg-white dark:hover:text-blue-950 bg-white/10 dark:bg-white/15 backdrop-blur-sm px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-200"
              >
                Contact Us
              </Button>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="grid grid-cols-1 gap-6 max-w-sm">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-yellow-400 dark:text-yellow-300 mb-4">
                  Our Impact
                </h3>
              </div>

              {Object.entries(slides[currentSlide].stats).map(
                ([key, value], index) => (
                  <div
                    key={key}
                    className="bg-black/40 dark:bg-black/60 backdrop-blur-md rounded-xl p-6 border border-white/30 dark:border-white/40 transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-yellow-500 rounded-full flex items-center justify-center">
                        {key === "years" && (
                          <Shield className="w-6 h-6 text-white" />
                        )}
                        {key === "clients" && (
                          <Users className="w-6 h-6 text-white" />
                        )}
                        {key === "guards" && (
                          <Award className="w-6 h-6 text-white" />
                        )}
                        {key === "projects" && (
                          <Award className="w-6 h-6 text-white" />
                        )}
                        {key === "coverage" && (
                          <Clock className="w-6 h-6 text-white" />
                        )}
                        {key === "rating" && (
                          <Award className="w-6 h-6 text-white" />
                        )}
                        {key === "response" && (
                          <Clock className="w-6 h-6 text-white" />
                        )}
                        {key === "locations" && (
                          <Shield className="w-6 h-6 text-white" />
                        )}
                        {key === "uptime" && (
                          <Shield className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">{value}</p>
                        <p className="text-gray-200 dark:text-gray-100 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 hover:bg-white/30 dark:bg-white/25 dark:hover:bg-white/35 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 dark:border-white/30 hover:scale-110"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/20 hover:bg-white/30 dark:bg-white/25 dark:hover:bg-white/35 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 dark:border-white/30 hover:scale-110"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-12 h-4 bg-gradient-to-r from-blue-400 to-yellow-400 dark:from-blue-300 dark:to-yellow-300"
                : "w-4 h-4 bg-white/50 hover:bg-white/70 dark:bg-white/60 dark:hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-400/20 to-blue-400/10 rounded-full -translate-y-48 translate-x-48 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-blue-400/20 to-yellow-400/10 rounded-full translate-y-32 translate-x-32 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-0 w-32 h-32 bg-gradient-to-r from-yellow-400/10 to-transparent rounded-full -translate-x-16 animate-pulse delay-500"></div>
    </section>
  );
}
