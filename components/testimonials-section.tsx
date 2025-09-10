"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Award,
  Users,
  Shield,
} from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    position: "Security Manager, Tech Corp",
    company: "Leading IT Company",
    content:
      "BHOOMI Services has been our trusted security partner for over 5 years. Their professional approach and reliable service have exceeded our expectations consistently.",
    rating: 5,
    image: "/professional-indian-man.png",
  },
  {
    name: "Priya Sharma",
    position: "HR Director",
    company: "Manufacturing Industries Ltd",
    content:
      "The manpower solutions provided by DSSL have been exceptional. They understand our requirements and deliver skilled personnel who integrate seamlessly with our operations.",
    rating: 5,
    image: "/professional-indian-woman.png",
  },
  {
    name: "Colonel Vikram Singh",
    position: "Facility Manager",
    company: "Government Defense Facility",
    content:
      "Their security protocols and trained personnel meet the highest standards required for sensitive government installations. Highly recommended for critical security needs.",
    rating: 5,
    image: "/indian-military-officer.jpg",
  },
  {
    name: "Amit Patel",
    position: "Operations Head",
    company: "Retail Chain Network",
    content:
      "DSSL's 24/7 monitoring services have significantly improved our store security. Their quick response time and professional handling of incidents is commendable.",
    rating: 5,
    image: "/professional-indian-businessman.png",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-purple-50/30">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-blue-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-8 py-3 text-sm font-medium rounded-full shadow-lg">
            TESTIMONIALS
          </Badge>
          <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Trusted by government agencies, corporations, and businesses across
            India for over two decades
          </p>

          <div className="flex justify-center items-center gap-12 mt-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">23+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Security Coverage</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-8">
                  <Card className="bg-white/80 backdrop-blur-xl border-0 shadow-2xl shadow-blue-500/10 rounded-3xl overflow-hidden group hover:shadow-3xl hover:shadow-blue-500/20 transition-all duration-500">
                    <CardContent className="p-12 relative">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-full blur-2xl"></div>

                      <div className="relative z-10">
                        <div className="flex items-start space-x-6 mb-8">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                            <Quote className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-8 italic">
                              "{testimonial.content}"
                            </p>

                            <div className="flex items-center mb-6 gap-1">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-6 h-6 text-yellow-400 fill-current drop-shadow-sm animate-pulse"
                                  style={{ animationDelay: `${i * 100}ms` }}
                                />
                              ))}
                              <span className="ml-3 text-sm text-gray-500 font-medium">
                                ({testimonial.rating}.0)
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-2xl backdrop-blur-sm">
                          <div className="relative">
                            <img
                              src={testimonial.image || "/placeholder.svg"}
                              alt={testimonial.name}
                              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                            />
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-900 mb-1">
                              {testimonial.name}
                            </h4>
                            <p className="text-blue-600 font-semibold mb-1">
                              {testimonial.position}
                            </p>
                            <p className="text-gray-500 text-sm">
                              {testimonial.company}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                              <Award className="w-6 h-6 text-white" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-16 h-16 bg-white/90 backdrop-blur-sm shadow-2xl rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 border border-blue-100"
          >
            <ChevronLeft className="w-8 h-8 text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-16 h-16 bg-white/90 backdrop-blur-sm shadow-2xl rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 border border-blue-100"
          >
            <ChevronRight className="w-8 h-8 text-gray-600" />
          </button>

          <div className="flex justify-center mt-12 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`relative w-12 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                {index === currentIndex && isAutoPlaying && (
                  <div className="absolute inset-0 bg-purple-600 rounded-full animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
