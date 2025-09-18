import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Leaf, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Shop",
      links: [
        { name: "All Products", href: "#" },
        { name: "Stationery", href: "#" },
        { name: "Decor", href: "#" },
        { name: "Gift Sets", href: "#" },
        { name: "New Arrivals", href: "#" }
      ]
    },
    {
      title: "About",
      links: [
        { name: "Our Story", href: "#" },
        { name: "Sustainability", href: "#" },
        { name: "Materials", href: "#" },
        { name: "Certifications", href: "#" },
        { name: "Blog", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "#" },
        { name: "FAQ", href: "#" },
        { name: "Shipping", href: "#" },
        { name: "Returns", href: "#" },
        { name: "Size Guide", href: "#" }
      ]
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" }
  ];

  const certifications = [
    "FSC Certified",
    "Carbon Neutral",
    "Recycled Materials",
    "Eco-Friendly Inks"
  ];

  return (
    <footer className="bg-gradient-to-t from-primary/5 to-background border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Brand section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-caveat font-semibold text-primary">
                  GreenDoodle
                </span>
              </div>
              
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Creativity meets sustainability. We craft beautiful stationery and decorative 
                items using eco-friendly materials, helping you express your creativity while 
                caring for our planet.
              </p>

              {/* Contact info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-accent-foreground" />
                  <span>hello@greendoodle.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-accent-foreground" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-accent-foreground" />
                  <span>Portland, Oregon, USA</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex items-center space-x-3">
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="sm"
                    className="w-10 h-10 p-0 hover:bg-accent/20 hover:text-accent-foreground"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </Button>
                ))}
              </div>
            </div>

            {/* Navigation sections */}
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h3 className="font-semibold text-foreground">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-accent-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border/50" />

        {/* Bottom footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-sm text-muted-foreground">
                © 2024 GreenDoodle. All rights reserved.
              </p>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap items-center gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="eco-badge text-xs"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;