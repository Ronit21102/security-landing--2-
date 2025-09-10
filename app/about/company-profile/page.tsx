import { ResponsiveNavbar } from "@/components/responsive-navbar";
import { Badge } from "@/components/ui/badge";
import { Building, MapPin, Users, Award, Shield, Target } from "lucide-react";

export default function CompanyProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNavbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">
              COMPANY PROFILE
            </Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">
              BHOOMI Services & Security Ltd.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              A comprehensive overview of our organization, capabilities, and
              commitment to excellence in security services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Company Overview
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                BHOOMI Services & Security Ltd. is a leading security and
                manpower solutions provider in India, established in 2017. We
                have grown from a small security firm to a comprehensive service
                provider with operations across major Indian cities.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <Building className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Headquarters</h3>
                  <p className="text-gray-600 text-sm">Kolkata, West Bengal</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <MapPin className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Presence</h3>
                  <p className="text-gray-600 text-sm">15+ Cities Nationwide</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <Users className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Workforce</h3>
                  <p className="text-gray-600 text-sm">10,000+ Employees</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <Award className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Experience</h3>
                  <p className="text-gray-600 text-sm">23+ Years</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">
                Key Statistics
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Annual Revenue</span>
                  <span className="font-semibold text-gray-900">
                    ₹500+ Crores
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Active Clients</span>
                  <span className="font-semibold text-gray-900">2,000+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Security Personnel</span>
                  <span className="font-semibold text-gray-900">8,500+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Office Locations</span>
                  <span className="font-semibold text-gray-900">25+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Training Centers</span>
                  <span className="font-semibold text-gray-900">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Client Retention Rate</span>
                  <span className="font-semibold text-gray-900">95%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg mb-16">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">
              Our Certifications & Accreditations
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  ISO 9001:2015
                </h3>
                <p className="text-gray-600 text-sm">
                  Quality Management System Certification
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  PSARA Licensed
                </h3>
                <p className="text-gray-600 text-sm">
                  Private Security Agencies Regulation Act
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  NSDC Certified
                </h3>
                <p className="text-gray-600 text-sm">
                  National Skill Development Corporation
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">
              Corporate Information
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Legal Details
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div>
                    <strong>Company Name:</strong> BHOOMI Services & Security
                    Ltd.
                  </div>
                  <div>
                    <strong>Incorporation Year:</strong> 2017
                  </div>
                  <div>
                    <strong>Legal Status:</strong> Private Limited Company
                  </div>
                  <div>
                    <strong>CIN:</strong> U74999WB2017PLC093456
                  </div>
                  <div>
                    <strong>GST Number:</strong> 19AABCD1234E1Z5
                  </div>
                  <div>
                    <strong>PAN:</strong> AABCD1234E
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Contact Information
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div>
                    <strong>Registered Office:</strong>
                    <br />
                    5/815, VIKAS NAGAR <br />
                    LUCKNOW UP, 226022 IN
                  </div>
                  <div>
                    <strong>Phone:</strong> +91-6392883790
                  </div>
                  <div>
                    <strong>Email:</strong> bhoomi@gmail.com
                  </div>
                  <div>
                    <strong>Website:</strong> www.dssl.ind.in
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
