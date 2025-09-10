import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Award,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

import { ResponsiveNavbar } from "@/components/responsive-navbar";
import { HeroCarousel } from "@/components/hero-carousel";
import { EnhancedServices } from "@/components/enhanced-services";
import { TestimonialsSection } from "@/components/testimonials-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { MapSection } from "@/components/map-section";

export default function SecurityLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNavbar />

      <HeroCarousel />

      {/* About Section */}
      {/* <ScrollReveal>
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal direction="left" delay={200}>
                <div className="relative">
                  <img
                    src="/professional-security-team-underwater-training-exe.jpg"
                    alt="Security Training"
                    className="rounded-lg shadow-lg"
                  />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={400}>
                <div>
                  <Badge className="mb-4 bg-blue-100 text-blue-800">ABOUT US</Badge>
                  <h2 className="text-4xl font-bold mb-6 text-gray-900">Welcome to BHOOMI Services and Security</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our Group was founded in 2017 with intense focus on pioneering Security Guarding and Manpower
                    Solutions. Over these years, we have continuously built our capability in different service sectors
                    acquiring trust of celebrated government agencies, like Indian Army, Indian Navy, Indian Air Force,
                    Indian Railways and Wbseb Technology Services.
                  </p>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    Our clients include Retail Field Players, Manufacturing and Corporate Sector, Government Bodies,
                    Educational Institutions, Banks & ATM Centers, Small & Medium sized Industries to name a few.
                  </p>

                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Learn More About Us
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollReveal> */}

      <ScrollReveal delay={200}>
        <EnhancedServices />
      </ScrollReveal>

      <ScrollReveal delay={300}>
        <TestimonialsSection />
      </ScrollReveal>

      <ScrollReveal delay={400}>
        <MapSection />
      </ScrollReveal>

      {/* CTA Section */}
      {/* <ScrollReveal direction="fade" delay={200}>
        <section className="py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Secure Your Business?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Contact us today for a free consultation and discover how we can
              protect what matters most to you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Get Free Quote
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                Call Now: +91-6392883790
              </Button>
            </div>
          </div>
        </section>
      </ScrollReveal> */}

      {/* Footer */}
      <ScrollReveal delay={100}>
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold">BHOOMI</h3>
                    <p className="text-sm text-gray-400">SERVICES & SECURITY</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-4">
                  Pioneering Security Guarding and Manpower Solutions since
                  2017.
                </p>
                <div className="flex space-x-4">
                  <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                  <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                  <Instagram className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <a href="#" className="hover:text-white">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Our Clients
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Careers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <a href="#" className="hover:text-white">
                      Security Guarding
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Manpower Solutions
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Consulting
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white">
                      Training
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact Info</h4>
                <div className="space-y-3 text-gray-400">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                    <p>5/815, VIKAS NAGAR LUCKNOW UP 226022 IN</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-0 h-auto"
                    >
                      +91-6392883790
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-0 h-auto"
                    >
                      bhoomi@gmail.com
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>
                &copy; 2024 BHOOMI Services and Security Ltd. All rights
                reserved.
              </p>
            </div>
          </div>
        </footer>
      </ScrollReveal>
    </div>
  );
}
