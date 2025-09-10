import { ResponsiveNavbar } from "@/components/responsive-navbar";
import { Eye, Target, Heart } from "lucide-react";

export default function VisionMission() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ResponsiveNavbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Vision & Mission
          </h1>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-center mb-6">
                <Eye className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-semibold text-gray-800">
                  Our Vision
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be India's most trusted and innovative security solutions
                provider, setting new standards in safety and protection while
                contributing to a secure and peaceful society for all.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-semibold text-gray-800">
                  Our Mission
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To deliver comprehensive, reliable, and technology-driven
                security services that protect our clients' assets, people, and
                interests while maintaining the highest standards of
                professionalism and integrity.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <div className="flex items-center mb-6">
              <Heart className="w-8 h-8 text-blue-600 mr-3" />
              <h2 className="text-2xl font-semibold text-gray-800">
                Core Values
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Integrity
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We conduct our business with honesty, transparency, and
                    ethical practices in all our interactions.
                  </p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Excellence
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We strive for excellence in every service we provide,
                    continuously improving our standards and capabilities.
                  </p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Reliability
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Our clients can depend on us to deliver consistent,
                    high-quality security services 24/7, 365 days a year.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Innovation
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We embrace new technologies and innovative approaches to
                    enhance our security solutions and stay ahead of emerging
                    threats.
                  </p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">Respect</h3>
                  <p className="text-gray-600 text-sm">
                    We treat all individuals with dignity and respect, fostering
                    an inclusive environment for our team and clients.
                  </p>
                </div>

                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Commitment
                  </h3>
                  <p className="text-gray-600 text-sm">
                    We are dedicated to our clients' success and safety, going
                    above and beyond to meet their security needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-sm p-8 text-white">
            <h2 className="text-2xl font-semibold mb-4">
              Our Commitment to You
            </h2>
            <p className="leading-relaxed">
              At BHOOMI Services & Security Ltd., we understand that security is
              not just about protection—it's about peace of mind. Our commitment
              extends beyond traditional security services to building lasting
              partnerships with our clients, ensuring their safety and success
              in an ever-evolving world.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
