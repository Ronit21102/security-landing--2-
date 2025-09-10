import { ResponsiveNavbar } from "@/components/responsive-navbar"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Mail } from "lucide-react"

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNavbar />

      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">LEADERSHIP TEAM</Badge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">Meet Our Leadership</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Experienced professionals leading our organization with vision, expertise, and commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Executive Leadership */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Executive Leadership</h2>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-man.png"
                  alt="CEO"
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Rajesh Kumar</h3>
                <p className="text-blue-600 mb-4 font-semibold">Chief Executive Officer & Founder</p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  With over 25 years of experience in security management and business development, Rajesh founded DSSL
                  with a vision to revolutionize the security industry in India. He holds an MBA from IIM Calcutta and
                  has been instrumental in establishing partnerships with government agencies.
                </p>
                <div className="flex justify-center space-x-3">
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                  <Mail className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg text-center">
                <img
                  src="/indian-military-officer.jpg"
                  alt="COO"
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Col. Amit Singh (Retd.)</h3>
                <p className="text-blue-600 mb-4 font-semibold">Chief Operations Officer</p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  A decorated former Indian Army officer with 30 years of military service, Col. Singh brings
                  unparalleled expertise in security operations, training, and strategic planning. He has served in
                  various challenging terrains and conflict zones, making him an invaluable asset to our operations
                  team.
                </p>
                <div className="flex justify-center space-x-3">
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                  <Mail className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-woman.png"
                  alt="CFO"
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Priya Sharma</h3>
                <p className="text-blue-600 mb-4 font-semibold">Chief Financial Officer</p>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  A Chartered Accountant with over 20 years of experience in financial management and strategic
                  planning. Priya has been instrumental in DSSL's financial growth and expansion strategies. She
                  previously worked with leading consulting firms and brings deep expertise in corporate finance.
                </p>
                <div className="flex justify-center space-x-3">
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                  <Mail className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          {/* Department Heads */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Department Heads</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-businessman.png"
                  alt="Head of Security Operations"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold mb-1 text-gray-900">Suresh Patel</h3>
                <p className="text-blue-600 mb-2 text-sm font-semibold">Head of Security Operations</p>
                <p className="text-gray-600 text-xs">15+ years in security management</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-woman.png"
                  alt="Head of HR"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold mb-1 text-gray-900">Meera Gupta</h3>
                <p className="text-blue-600 mb-2 text-sm font-semibold">Head of Human Resources</p>
                <p className="text-gray-600 text-xs">12+ years in HR & talent management</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-man.png"
                  alt="Head of Training"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold mb-1 text-gray-900">Vikram Joshi</h3>
                <p className="text-blue-600 mb-2 text-sm font-semibold">Head of Training & Development</p>
                <p className="text-gray-600 text-xs">18+ years in security training</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <img
                  src="/professional-indian-businessman.png"
                  alt="Head of Business Development"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold mb-1 text-gray-900">Arjun Reddy</h3>
                <p className="text-blue-600 mb-2 text-sm font-semibold">Head of Business Development</p>
                <p className="text-gray-600 text-xs">14+ years in sales & partnerships</p>
              </div>
            </div>
          </div>

          {/* Advisory Board */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Advisory Board</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Brig. K.S. Rathore (Retd.)</h3>
                <p className="text-blue-600 mb-3 font-semibold">Security Advisor</p>
                <p className="text-gray-600 text-sm">
                  Former Brigadier with expertise in counter-terrorism and strategic security planning. Provides
                  guidance on advanced security protocols and threat assessment.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-2 text-gray-900">Dr. Anita Malhotra</h3>
                <p className="text-blue-600 mb-3 font-semibold">HR & Training Advisor</p>
                <p className="text-gray-600 text-sm">
                  PhD in Organizational Psychology with 25+ years in corporate training and development. Advises on
                  employee development and training methodologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
