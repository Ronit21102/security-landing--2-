"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, Users, Clock, Award, Eye, UserCheck, Building, Headphones, ArrowRight } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: Shield,
    title: "Security Guarding",
    description:
      "Professional security personnel for residential and commercial properties with comprehensive training",
    features: ["Armed & Unarmed Guards", "Access Control", "Patrol Services", "Emergency Response"],
    image: "/professional-security-guards-team.jpg",
  },
  {
    icon: Users,
    title: "Manpower Solutions",
    description: "Skilled and unskilled workforce solutions for various industries with proper documentation",
    features: ["Temporary Staffing", "Permanent Placement", "Contract Labor", "Skill Development"],
    image: "/manpower-construction-workers.jpg",
  },
  {
    icon: Clock,
    title: "Emergency Services",
    description: "Rapid response emergency services for critical situations and incidents",
    features: ["Emergency Response", "Crisis Management", "Evacuation Support", "Medical Assistance"],
    image: "/emergency-response-team.jpg",
  },
  {
    icon: Award,
    title: "Security Consulting",
    description: "Security assessment and risk management consulting for comprehensive protection",
    features: ["Risk Assessment", "Security Audits", "Policy Development", "Training Programs"],
    image: "/security-consulting-meeting.jpg",
  },
  {
    icon: Eye,
    title: "24/7 Monitoring",
    description: "Round-the-clock surveillance and monitoring services with advanced technology",
    features: ["CCTV Surveillance", "Remote Monitoring", "Alarm Systems", "Incident Reporting"],
    image: "/cctv-monitoring-center.jpg",
  },
  {
    icon: UserCheck,
    title: "Background Verification",
    description: "Thorough background checks and verification services for personnel screening",
    features: ["Employee Verification", "Tenant Screening", "Vendor Checks", "Document Validation"],
    image: "/background-verification-documents.jpg",
  },
  {
    icon: Building,
    title: "Facility Management",
    description: "Complete facility management services including maintenance and housekeeping",
    features: ["Housekeeping", "Maintenance", "Landscaping", "Waste Management"],
    image: "/facility-management-cleaning.jpg",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Dedicated customer support and complaint handling services",
    features: ["24/7 Helpdesk", "Complaint Resolution", "Service Coordination", "Quality Assurance"],
    image: "/customer-support-center.jpg",
  },
]

export function EnhancedServices() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
      return () => container.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={containerRef}>
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 px-6 py-2 text-sm font-medium">
            OUR SERVICES
          </Badge>
          <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            Comprehensive Security Solutions
          </h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            We provide a wide range of security and manpower services tailored to meet your specific needs with
            cutting-edge technology and expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 bg-transparent cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl border border-white/20 rounded-2xl group-hover:border-blue-400/50 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                </div>

                <CardContent className="relative p-8 z-10 h-full flex flex-col">
                  <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-blue-500/80 transition-all duration-500 group-hover:scale-110">
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="absolute bottom-4 left-4 w-8 h-8 bg-blue-500/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-white transition-all duration-500">
                    {service.title}
                  </h3>

                  <p className="text-blue-100/80 text-center mb-6 leading-relaxed flex-grow group-hover:text-white/90 transition-colors duration-300">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-sm text-blue-200/70 group-hover:text-blue-100 transition-all duration-300"
                        style={{
                          transitionDelay: `${featureIndex * 100}ms`,
                        }}
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-white/30 text-white hover:bg-white hover:text-blue-900 transition-all duration-300 group-hover:border-blue-400 group-hover:shadow-lg group-hover:shadow-blue-500/25"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>

                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 p-[1px] animate-pulse">
                    <div className="w-full h-full rounded-2xl bg-transparent" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-20">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 text-lg font-semibold rounded-full shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105"
          >
            Explore All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
