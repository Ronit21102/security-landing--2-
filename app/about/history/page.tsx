import { ResponsiveNavbar } from "@/components/responsive-navbar";

export default function CompanyHistory() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ResponsiveNavbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Company History
          </h1>

          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Our Journey Since 2017
            </h2>

            <div className="space-y-8">
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2017 - Foundation
                </h3>
                <p className="text-gray-600">
                  BHOOMI Services & Security Ltd. was established with a vision
                  to provide comprehensive security solutions to businesses and
                  individuals across India. Started with a team of 25 dedicated
                  security professionals.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2005 - Expansion
                </h3>
                <p className="text-gray-600">
                  Expanded operations to cover major metropolitan cities
                  including Mumbai, Delhi, and Bangalore. Introduced advanced
                  security technologies and training programs.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2010 - Technology Integration
                </h3>
                <p className="text-gray-600">
                  Pioneered the integration of modern surveillance systems and
                  digital security solutions. Became one of the first security
                  companies to offer 24/7 monitoring services.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2015 - Industry Recognition
                </h3>
                <p className="text-gray-600">
                  Received multiple industry awards for excellence in security
                  services. Expanded team to over 5,000 trained security
                  professionals across India.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2020 - Digital Transformation
                </h3>
                <p className="text-gray-600">
                  Launched mobile app-based security management system and
                  AI-powered threat detection capabilities. Adapted services for
                  post-pandemic security requirements.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  2024 - Present
                </h3>
                <p className="text-gray-600">
                  Today, we serve over 2,000 clients nationwide with a workforce
                  of 10,000+ security professionals. Continuing to innovate with
                  smart security solutions and sustainable practices.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">23+</h3>
              <p className="text-gray-600">Years of Excellence</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">2000+</h3>
              <p className="text-gray-600">Satisfied Clients</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-600 mb-2">10000+</h3>
              <p className="text-gray-600">Security Professionals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
