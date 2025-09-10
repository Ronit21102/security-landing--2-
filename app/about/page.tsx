import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResponsiveNavbar } from "@/components/responsive-navbar";
import { Award, Users, Shield, Target, CheckCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">ABOUT US</Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              Pioneering Security Solutions Since 2017
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              BHOOMI Services and Security Ltd. has been at the forefront of
              providing comprehensive security and manpower solutions across
              India for over two decades.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Our Story
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 2017 with an intense focus on pioneering Security
                Guarding and Manpower Solutions, our group has continuously
                built capabilities across different service sectors. We have
                earned the trust of celebrated government agencies including the
                Indian Army, Indian Navy, Indian Air Force, Indian Railways, and
                WBSEB Technology Services.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our diverse clientele spans across Retail Field Players,
                Manufacturing and Corporate Sectors, Government Bodies,
                Educational Institutions, Banks & ATM Centers, and Small &
                Medium-sized Industries.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    23+
                  </div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    500+
                  </div>
                  <div className="text-gray-600">Satisfied Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/professional-security-team-underwater-training-exe.jpg"
                alt="Security Team Training"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center">
                <Award className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To provide comprehensive, reliable, and innovative security
                solutions that protect our clients' assets, people, and
                reputation while maintaining the highest standards of
                professionalism and integrity.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To be India's most trusted security and manpower solutions
                provider, recognized for our excellence, innovation, and
                commitment to creating safer environments for businesses and
                communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide every aspect of our operations
              and relationships
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Integrity
              </h3>
              <p className="text-gray-600">
                We conduct our business with the highest ethical standards and
                transparency
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Excellence
              </h3>
              <p className="text-gray-600">
                We strive for excellence in every service we provide and
                relationship we build
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Reliability
              </h3>
              <p className="text-gray-600">
                Our clients can depend on us to deliver consistent, high-quality
                services
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the experienced professionals who lead our organization
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <img
                src="/professional-indian-man.png"
                alt="CEO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Rajesh Kumar
              </h3>
              <p className="text-blue-600 mb-3">Chief Executive Officer</p>
              <p className="text-gray-600 text-sm">
                25+ years of experience in security management and business
                development
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <img
                src="/indian-military-officer.jpg"
                alt="COO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Col. Amit Singh
              </h3>
              <p className="text-blue-600 mb-3">Chief Operations Officer</p>
              <p className="text-gray-600 text-sm">
                Former Indian Army officer with expertise in security operations
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <img
                src="/professional-indian-woman.png"
                alt="CFO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Priya Sharma
              </h3>
              <p className="text-blue-600 mb-3">Chief Financial Officer</p>
              <p className="text-gray-600 text-sm">
                CA with 20+ years in financial management and strategic planning
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Partner with Us?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Let's discuss how we can provide the security solutions your
            business needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Get in Touch
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Call: +91-6392883790
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
