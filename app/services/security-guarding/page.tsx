import { ResponsiveNavbar } from "@/components/responsive-navbar"
import { Badge } from "@/components/ui/badge"
import { Shield, Clock, Users, CheckCircle } from "lucide-react"

export default function SecurityGuardingPage() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNavbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">SECURITY GUARDING</Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">Professional Security Guard Services</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Highly trained security personnel providing round-the-clock protection for your premises, assets, and
              people.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Why Choose Our Security Guards?</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our security guards undergo rigorous training and background checks to ensure they meet the highest
                standards of professionalism and reliability.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Comprehensive Training</h3>
                    <p className="text-gray-600">
                      120+ hours of security training including emergency response and conflict resolution
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Background Verified</h3>
                    <p className="text-gray-600">
                      Thorough background checks and police verification for all personnel
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Licensed & Insured</h3>
                    <p className="text-gray-600">
                      All guards are properly licensed and covered under comprehensive insurance
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/security-guards-in-uniform-professional-setting.jpg"
                alt="Professional Security Guards"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Armed Security</h3>
              <p className="text-gray-600 mb-4">
                Highly trained armed guards for high-risk environments requiring maximum protection.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Licensed firearm carriers</li>
                <li>• Advanced tactical training</li>
                <li>• Emergency response protocols</li>
                <li>• Risk assessment expertise</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Unarmed Security</h3>
              <p className="text-gray-600 mb-4">
                Professional unarmed guards for general security and access control needs.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Access control management</li>
                <li>• Visitor screening & registration</li>
                <li>• Patrol & surveillance duties</li>
                <li>• Incident reporting</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Mobile Patrol</h3>
              <p className="text-gray-600 mb-4">
                Mobile security units providing flexible coverage across multiple locations.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Random patrol schedules</li>
                <li>• Multi-site coverage</li>
                <li>• Rapid response capability</li>
                <li>• GPS tracking & reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
