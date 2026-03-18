"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { MessageSquare, Sparkles, Sun, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="small"
      sizing="mediumSizeLargeTitles"
      background="floatingGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="SolarVision"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Solutions", id: "features" },
            { name: "Products", id: "products" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Harness the Power of 3D Solar Technology"
          description="Experience next-generation solar panel solutions with immersive 3D visualization and advanced energy efficiency. Transform your energy future with cutting-edge renewable technology."
          background={{ variant: "canvas-reveal" }}
          tag="Innovation in Energy"
          tagIcon={Zap}
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Explore Solutions", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          leftCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/a-stunning-3d-rendered-solar-panel-array-1773854234390-bd4f108b.png",              imageAlt: "3D Solar Panel Array visualization"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/close-up-detailed-view-of-transparent-so-1773854233065-948b3f9f.png",              imageAlt: "Advanced solar technology glass structure"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/comprehensive-renewable-energy-system-ov-1773854233990-8bff9050.png",              imageAlt: "Renewable energy system overview"
            }
          ]}
          rightCarouselItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/dynamic-3d-scrolling-animation-showing-s-1773854233668-9bb819f4.png",              imageAlt: "3D scrolling solar panel animation"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/interactive-glass-panel-effect-showing-l-1773854232557-0e86ec48.png",              imageAlt: "Interactive glass panel effect"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/energy-flow-visualization-showing-partic-1773854233545-9a75d7fb.png",              imageAlt: "Energy flow visualization"
            }
          ]}
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-woman-with-bl-1773854233467-ca2cf8fe.png",              alt: "Industry Expert"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-man-with-dark-1773854232800-18f200f1.png",              alt: "Tech Pioneer"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-diverse-indiv-1773854233145-a367c4f4.png",              alt: "Sustainability Lead"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-person-with-d-1773854238908-b06c8d49.png",              alt: "Engineer"
            }
          ]}
          avatarText="Join 10,000+ businesses transforming energy"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          title="Leading the Solar Revolution"
          description="SolarVision combines innovative 3D technology with sustainable energy solutions. Our mission is to make renewable energy accessible, efficient, and visually stunning for businesses worldwide."
          tag="Our Mission"
          tagIcon={Sun}
          tagAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/modern-solar-panel-manufacturing-facilit-1773854233334-2e52db56.png"
          imageAlt="Solar technology manufacturing facility"
          mediaAnimation="blur-reveal"
          metrics={[
            { value: "500K+", title: "Solar Panels Deployed" },
            { value: "99.8%", title: "System Efficiency Rate" },
            { value: "50+", title: "Countries Served" },
            { value: "15 GW", title: "Total Energy Generated" }
          ]}
          metricsAnimation="scale-rotate"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Advanced Solar Solutions"
          description="Discover our comprehensive feature set designed to maximize energy capture and system performance with cutting-edge 3D monitoring."
          tag="Technology"
          tagIcon={Zap}
          tagAnimation="opacity"
          buttons={[{ text: "View Features", href: "#products" }]}
          buttonAnimation="slide-up"
          features={[
            {
              title: "3D Glass Panel Design",              description: "Revolutionary transparent solar panels with enhanced light absorption using advanced optical glass technology.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/detailed-close-up-of-transparent-solar-g-1773854234673-2a357381.png",              imageAlt: "3D glass solar panel design"
            },
            {
              title: "Real-Time Monitoring",              description: "Live 3D visualization dashboard tracking energy production, efficiency metrics, and system performance in real-time.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/modern-digital-dashboard-showing-3d-real-1773854233777-672fe937.png",              imageAlt: "Real-time monitoring dashboard"
            },
            {
              title: "Smart Integration",              description: "Seamlessly integrates with IoT devices and smart home systems for automated energy management and optimization.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/smart-home-ecosystem-showing-solar-panel-1773854233761-cf415d72.png",              imageAlt: "Smart integration interface"
            },
            {
              title: "Weather Adaptation",              description: "AI-powered system automatically adjusts panel angles and configurations based on weather patterns and sun position.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/futuristic-weather-adaptation-system-sho-1773854233841-23b3202f.png",              imageAlt: "Weather adaptation technology"
            },
            {
              title: "Energy Storage",              description: "Advanced battery storage systems with 3D thermal management for maximum energy retention and efficiency.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/advanced-battery-storage-system-with-3d--1773854233743-e16599a3.png",              imageAlt: "Energy storage system"
            }
          ]}
          gridVariant="bento-grid"
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Premium Solar Panel Systems"
          description="Explore our cutting-edge solar panel lineup featuring 3D glass technology and advanced energy conversion."
          tag="Product Line"
          tagIcon={Sparkles}
          tagAnimation="blur-reveal"
          buttons={[{ text: "Request Quote", href: "#contact" }]}
          buttonAnimation="slide-up"
          products={[
            {
              id: "pro-x1",              brand: "SolarVision",              name: "SolarX 3D Pro",              price: "$4,999",              rating: 5,
              reviewCount: "342",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/premium-solarx-3d-pro-solar-panel-produc-1773854232507-fb105e84.png",              imageAlt: "SolarX 3D Pro panel"
            },
            {
              id: "elite-plus",              brand: "SolarVision",              name: "Elite Glass Plus",              price: "$6,499",              rating: 5,
              reviewCount: "289",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/elite-glass-plus-solar-panel-featuring-t-1773854233172-563eb0fc.png",              imageAlt: "Elite Glass Plus panel"
            },
            {
              id: "max-capacity",              brand: "SolarVision",              name: "MaxCapacity 3D",              price: "$8,999",              rating: 5,
              reviewCount: "156",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/maxcapacity-3d-solar-panel-flagship-mode-1773854233811-867b1426.png",              imageAlt: "MaxCapacity 3D panel"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Performance Excellence"
          description="Our systems deliver industry-leading metrics in efficiency, durability, and ROI. Real data from thousands of installations worldwide."
          tag="Performance Data"
          tagIcon={TrendingUp}
          tagAnimation="opacity"
          metrics={[
            {
              id: "efficiency",              value: "99.8%",              title: "System Efficiency",              items: ["Advanced optical design", "Zero-loss energy transfer", "Real-time optimization"]
            },
            {
              id: "lifespan",              value: "50+ Yrs",              title: "Guaranteed Lifespan",              items: ["Durability tested", "Weather resistant", "Premium materials"]
            },
            {
              id: "roi",              value: "5.2 Yrs",              title: "Average ROI",              items: ["Quick payback period", "Long-term savings", "Government incentives"]
            },
            {
              id: "power",              value: "425W",              title: "Peak Output",              items: ["Per panel maximum", "Industry-leading specs", "Consistent performance"]
            }
          ]}
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="Trusted by Industry Leaders"
          description="See what customers are saying about their experience with SolarVision's 3D solar technology and seamless installation process."
          tag="Customer Stories"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          showRating={true}
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Sarah Chen",              handle: "CEO, GreenTech Solutions",              testimonial: "The 3D visualization dashboard is incredible. Our energy efficiency improved by 34% after switching to SolarVision. Best investment we've made.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-woman-in-her--1773854233254-d8e4fc8c.png",              imageAlt: "Sarah Chen"
            },
            {
              id: "2",              name: "Marcus Rodriguez",              handle: "Operations Director, EcoManufacturing",              testimonial: "Installation was seamless, and the support team is exceptional. We've seen amazing ROI in just 18 months. Highly recommend.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-man-in-his-40-1773854233203-c910cd2c.png",              imageAlt: "Marcus Rodriguez"
            },
            {
              id: "3",              name: "Lisa Anderson",              handle: "Facilities Manager, Corporate Campus",              testimonial: "The 3D monitoring system gives us complete visibility. We've reduced our carbon footprint and energy costs simultaneously.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-woman-with-fr-1773854232458-ae5273ac.png",              imageAlt: "Lisa Anderson"
            },
            {
              id: "4",              name: "James Wilson",              handle: "Founder, SustainableFutures Inc",              testimonial: "SolarVision's glass panel technology is game-changing. The aesthetic appeal combined with performance is unmatched in the industry.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-man-with-entr-1773854233123-dde7d526.png",              imageAlt: "James Wilson"
            },
            {
              id: "5",              name: "Emma Thompson",              handle: "Sustainability Officer, Global Logistics",              testimonial: "Outstanding ROI, exceptional durability, and the technical support is world-class. A true partner in our green transformation.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-woman-with-le-1773854232393-bec964fa.png",              imageAlt: "Emma Thompson"
            },
            {
              id: "6",              name: "David Kim",              handle: "Project Manager, Innovation Labs",              testimonial: "The 3D scrolling animations on their site prepared us for how advanced their actual product is. Impressed on every level.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/professional-headshot-of-a-man-with-tech-1773854232626-52a9acc1.png",              imageAlt: "David Kim"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Start Your Solar Journey"
          description="Get in touch with our solar experts to find the perfect solution for your energy needs. We're here to answer all your questions."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B7xlTCCs7mVoZZITmwCrPfpcJV/aerial-view-of-a-large-scale-solar-farm--1773854233520-3b670b6b.png"
          imageAlt="Solar farm installation"
          mediaAnimation="slide-up"
          mediaPosition="left"
          useInvertedBackground={true}
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "company", type: "text", placeholder: "Company Name", required: false },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: false }
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your energy goals and requirements",            rows: 5,
            required: true
          }}
          buttonText="Schedule Consultation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="SolarVision"
          copyrightText="© 2025 SolarVision. All rights reserved. Powering sustainable energy."
          columns={[
            {
              title: "Solutions",              items: [
                { label: "3D Solar Panels", href: "#products" },
                { label: "Energy Storage", href: "#features" },
                { label: "Smart Monitoring", href: "#features" },
                { label: "Installation", href: "#contact" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Technology", href: "#features" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Documentation", href: "#" },
                { label: "FAQ", href: "#" },
                { label: "Support Portal", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Compliance", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}