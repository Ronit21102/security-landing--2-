"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  ExternalLink,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
} from "lucide-react";

export function MapSection() {
  const [activeTab, setActiveTab] = useState("contact");
  const officeLocation = {
    address: "5/815, VIKAS NAGAR LUCKNOW UP 226022 IN",
    lat: 26.897808,
    lng: 80.967329,
    phone: "+91-6392883790",
    email: "bhoomi@gmail.com",
  };

  const openInGoogleMaps = () => {
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      officeLocation.address
    )}`;
    window.open(googleMapsUrl, "_blank");
  };

  const openDirections = () => {
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      officeLocation.address
    )}`;
    window.open(directionsUrl, "_blank");
  };

  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 px-8 py-3 text-sm font-medium rounded-full">
            FIND US
          </Badge>
          <h2 className="text-6xl font-bold mb-8 bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            Our Office Location
          </h2>
          <p className="text-blue-100 max-w-4xl mx-auto text-xl leading-relaxed">
            Visit our headquarters in Kolkata or get in touch with us for any
            security and manpower solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20 group-hover:border-blue-400/50 transition-all duration-500">
              <div className="h-96 relative">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3389.6610762024966!2d80.96706347913594!3d26.89766240250174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957e85b4583a1%3A0xc42b5bc9a3e45d34!2s5%2C%20Sector-10%2C%20Sector%2011%2C%20Vikas%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh%20226022!5e0!3m2!1sen!2sin!4v1757503833229!5m2!1sen!2sin`}
                  width="100%"
                  height="100%"
                  loading="lazy"
                />

                <div className="absolute top-6 right-6 flex flex-col gap-3">
                  <Button
                    onClick={openInGoogleMaps}
                    size="sm"
                    className="bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white hover:scale-105 shadow-xl border border-white/50 transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open in Maps
                  </Button>
                  <Button
                    onClick={openDirections}
                    size="sm"
                    className="bg-blue-600/90 backdrop-blur-sm text-white hover:bg-blue-700 hover:scale-105 shadow-xl transition-all duration-300"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Tab Navigation */}
            <div className="flex space-x-2 bg-white/10 backdrop-blur-sm rounded-2xl p-2">
              {[
                { id: "contact", label: "Contact Info", icon: Phone },
                { id: "hours", label: "Business Hours", icon: Clock },
                { id: "connect", label: "Connect", icon: MessageCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-white text-blue-900 shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {activeTab === "contact" && (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <h3 className="text-3xl font-bold text-white mb-8">
                    Contact Information
                  </h3>

                  <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <MapPin className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white mb-2 text-lg">
                            Office Address
                          </h4>
                          <p className="text-blue-100 leading-relaxed">
                            {officeLocation.address}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-green-400/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Phone className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white mb-2 text-lg">
                            Phone Number
                          </h4>
                          <a
                            href={`tel:${officeLocation.phone}`}
                            className="text-green-300 hover:text-green-200 font-medium text-lg transition-colors duration-300"
                          >
                            {officeLocation.phone}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-xl border border-white/20 hover:border-orange-400/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Mail className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white mb-2 text-lg">
                            Email Address
                          </h4>
                          <a
                            href={`mailto:${officeLocation.email}`}
                            className="text-orange-300 hover:text-orange-200 font-medium text-lg transition-colors duration-300"
                          >
                            {officeLocation.email}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "hours" && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-3xl font-bold text-white mb-8">
                    Business Hours
                  </h3>
                  <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
                    <CardContent className="p-8">
                      <div className="space-y-4">
                        {[
                          {
                            day: "Monday - Friday",
                            hours: "9:00 AM - 6:00 PM",
                            status: "open",
                          },
                          {
                            day: "Saturday",
                            hours: "9:00 AM - 2:00 PM",
                            status: "limited",
                          },
                          { day: "Sunday", hours: "Closed", status: "closed" },
                        ].map((schedule, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0"
                          >
                            <span className="text-blue-100 font-medium">
                              {schedule.day}:
                            </span>
                            <span
                              className={`font-bold ${
                                schedule.status === "open"
                                  ? "text-green-300"
                                  : schedule.status === "limited"
                                  ? "text-yellow-300"
                                  : "text-red-300"
                              }`}
                            >
                              {schedule.hours}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "connect" && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-3xl font-bold text-white mb-8">
                    Connect With Us
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      onClick={openDirections}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white h-16 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                      <Navigation className="w-5 h-5 mr-2" />
                      Get Directions
                    </Button>
                    <Button
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white h-16 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      onClick={() =>
                        window.open(`tel:${officeLocation.phone}`, "_self")
                      }
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Call Now
                    </Button>
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-16 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 col-span-2"
                      onClick={() =>
                        window.open(`mailto:${officeLocation.email}`, "_self")
                      }
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
