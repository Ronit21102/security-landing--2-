"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Phone, Mail, Shield, Menu, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/", active: true },
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      { name: "Company History", href: "/about/history" },
      { name: "Vision & Mission", href: "/about/vision" },
      { name: "Company Profile", href: "/about/profile" },
      { name: "Leadership Team", href: "/about/leadership" },
      { name: "Awards & Recognition", href: "/about/awards" },
    ],
  },
  {
    name: "Services",
    href: "#services",
    dropdown: [
      { name: "Security Guards", href: "/services/security-guards" },
      { name: "Event Security", href: "/services/event-security" },
      { name: "Corporate Security", href: "/services/corporate-security" },
      { name: "Residential Security", href: "/services/residential-security" },
      { name: "Industrial Security", href: "/services/industrial-security" },
    ],
  },
  {
    name: "Our Clients",
    href: "#clients",
    dropdown: [
      { name: "Corporate Clients", href: "/clients/corporate" },
      { name: "Government Projects", href: "/clients/government" },
      { name: "Residential Complexes", href: "/clients/residential" },
      { name: "Case Studies", href: "/clients/case-studies" },
    ],
  },
  {
    name: "Partners",
    href: "#partners",
    dropdown: [
      { name: "Technology Partners", href: "/partners/technology" },
      { name: "Training Partners", href: "/partners/training" },
      { name: "Equipment Suppliers", href: "/partners/equipment" },
    ],
  },
  {
    name: "Careers",
    href: "#careers",
    dropdown: [
      { name: "Current Openings", href: "/careers/openings" },
      { name: "Training Programs", href: "/careers/training" },
      { name: "Benefits", href: "/careers/benefits" },
      { name: "Apply Now", href: "/careers/apply" },
    ],
  },
  { name: "Contact", href: "#contact" },
];

export function ResponsiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <header className="bg-background shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar - Hidden on mobile */}
        <div className="hidden lg:flex items-center justify-between py-2 text-sm border-b">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>+91-6392883790</span>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>bhoomi@gmail.com</span>
            </div>
          </div>
          <div className="text-muted-foreground">
            Trusted Security Solutions Since 2017
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">BHOOMI</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                SERVICES & SECURITY LTD.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 relative">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-blue-600 ${
                    item.active ? "text-blue-600" : "text-muted-foreground"
                  }`}
                >
                  <span>{item.name}</span>
                  {item.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="w-56 bg-popover rounded-lg shadow-lg border border-border py-2">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-foreground hover:text-blue-600 hover:bg-accent transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button, Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button */}
            <ThemeToggle />
            <Button className="hidden sm:flex bg-blue-600 hover:bg-blue-700 text-white">
              Get Quote
            </Button>

            {/* Mobile Menu Trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-bold text-foreground">BHOOMI</h2>
                      <p className="text-xs text-muted-foreground">
                        SERVICES & SECURITY
                      </p>
                    </div>
                  </div>
                  {/* Theme Toggle in Mobile Menu */}
                  <ThemeToggle />
                </div>

                {/* Mobile Navigation */}
                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <div key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between py-3 px-4 rounded-lg transition-colors ${
                          item.active
                            ? "bg-accent text-blue-600 font-medium"
                            : "text-muted-foreground hover:bg-accent"
                        }`}
                      >
                        <span>{item.name}</span>
                        {item.dropdown && <ChevronDown className="w-4 h-4" />}
                      </Link>

                      {/* Mobile Dropdown Items */}
                      {item.dropdown && (
                        <div className="ml-4 mt-1 space-y-1">
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              onClick={() => setIsOpen(false)}
                              className="block py-2 px-4 text-sm text-muted-foreground hover:text-blue-600 hover:bg-accent rounded-lg transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t space-y-4">
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span>+91-6392883790</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>bhoomi@gmail.com</span>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">
                    Get Free Quote
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
