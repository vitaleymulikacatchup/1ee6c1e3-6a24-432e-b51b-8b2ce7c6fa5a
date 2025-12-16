"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardMetrics from '@/components/sections/hero/HeroBillboardMetrics';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Award, Star, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="small"
      background="radialGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="My Live Is Drive"
          navItems={[
            { name: "Inventory", id: "products" },
            { name: "About", id: "about" },
            { name: "Finance", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Schedule Test Drive",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardMetrics
          title="Experience Driving Excellence"
          description="Discover our premium selection of luxury and performance vehicles. Find your perfect drive with expert guidance and unbeatable service."
          tag="Trusted Dealership"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907479816-bqt0s7rd.jpg"
          imageAlt="Featured luxury vehicle"
          frameStyle="browser"
          buttons={[
            { text: "Browse Inventory", href: "products" },
            { text: "Get Pre-Approved", href: "pricing" }
          ]}
          metricsLabel="Join thousands of satisfied customers who found their perfect vehicle"
          metrics={[
            { id: "1", value: "500+", label: "Vehicles in Stock" },
            { id: "2", value: "98%", label: "Customer Satisfaction" },
            { id: "3", value: "25+", label: "Years in Business" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Our Dealership"
          description={[
            "At My Live Is Drive, we believe that owning a vehicle should be an exciting and stress-free experience. With over 25 years in the automotive industry, we have built our reputation on integrity, quality, and exceptional customer service.",
            "Our expert team is passionate about helping you find the perfect vehicle that matches your lifestyle and budget. Whether you are looking for a luxury sedan, a rugged SUV, or a high-performance sports car, we have something for everyone."
          ]}
          showBorder={true}
          useInvertedBackground="noInvert"
          buttons={[
            { text: "Learn Our Story", href: "#" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Featured Vehicles"
          description="Explore our curated selection of premium automobiles"
          tag="New Arrivals"
          textboxLayout="default"
          products={[
            {
              id: "1",
              name: "BMW M440i xDrive",
              price: "$68,500",
              variant: "Metallic Silver  2 Colors",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907481506-5f91w5ar.jpg",
              imageAlt: "BMW M440i sedan"
            },
            {
              id: "2",
              name: "Mercedes-AMG GLE 63 S",
              price: "$102,300",
              variant: "Pearl Black  3 Colors",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907483216-fnmeolqa.jpg",
              imageAlt: "Mercedes luxury SUV"
            },
            {
              id: "3",
              name: "Porsche 911 Carrera",
              price: "$118,000",
              variant: "Racing Yellow  4 Colors",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907484432-20bmz0vc.jpg",
              imageAlt: "Porsche sports coupe"
            },
            {
              id: "4",
              name: "Tesla Model S Plaid",
              price: "$94,200",
              variant: "Pearl White Multi  2 Colors",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907479816-bqt0s7rd.jpg",
              imageAlt: "Tesla electric sedan"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          buttons={[
            { text: "View Full Inventory", href: "#" }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Financing Options"
          description="Flexible payment plans tailored to your budget and needs"
          tag="Get Approved Today"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          plans={[
            {
              id: "basic",
              badge: "Standard",
              price: "0% APR",
              subtitle: "36-month financing available",
              features: [
                "Standard loan terms",
                "Quick approval process",
                "Competitive rates",
                "Trade-in available"
              ],
              buttons: [
                { text: "Get Pre-Approved", href: "#" }
              ]
            },
            {
              id: "pro",
              badge: "Premium",
              price: "2.9% APR",
              subtitle: "60-month financing for qualified buyers",
              features: [
                "Extended loan terms",
                "Lower monthly payments",
                "Waived application fee",
                "Trade-in appraisal included",
                "Extended warranty options"
              ],
              buttons: [
                { text: "Apply Now", href: "#" }
              ]
            },
            {
              id: "elite",
              badge: "Elite",
              price: "Special Rate",
              subtitle: "Exclusive financing for premium vehicles",
              features: [
                "Customized loan terms",
                "Dedicated finance manager",
                "Gap insurance included",
                "Trade-in premium pricing",
                "Extended warranty coverage",
                "Priority service program"
              ],
              buttons: [
                { text: "Contact Sales", href: "#" }
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Why Choose Us"
          description="Leading metrics that define our commitment to excellence"
          tag="Performance"
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          containerStyle="default"
          useInvertedBackground="noInvert"
          metrics={[
            { id: "1", icon: TrendingUp, title: "Inventory", value: "500+" },
            { id: "2", icon: Users, title: "Happy Clients", value: "12,000+" },
            { id: "3", icon: Star, title: "Avg Rating", value: "4.8/5" },
            { id: "4", icon: Award, title: "Years Experience", value: "25+" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907488639-076vpqmu.jpg"
            },
            {
              id: "2",
              name: "James Rodriguez",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907489978-djpffcj3.jpg"
            },
            {
              id: "3",
              name: "Emily Chen",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907491307-l3jsncsn.jpg"
            },
            {
              id: "4",
              name: "Michael Thompson",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907492315-ex8q834d.jpg"
            },
            {
              id: "5",
              name: "Jessica Anderson",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907493376-nfxovj2e.jpg"
            },
            {
              id: "6",
              name: "David Williams",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907494550-gyzf8eei.jpg"
            }
          ]}
          cardTitle="Over 12,000 satisfied customers trust us to deliver exceptional vehicles and service"
          cardTag="Customer Reviews"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Premium Brands We Carry"
          description="We proudly represent world-class automotive manufacturers"
          tag="Authorized Dealers"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907495709-76wkmtd0.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907496983-zqvr7pe1.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907498372-5mf2v4zf.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907499676-70x1ofq7.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907501025-3iicc15z.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907502406-4f14i3v3.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907504022-n5epshkj.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907505021-g5uarzjn.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907506258-qj3irz3c.jpg"
          ]}
          showCard={true}
          speed={40}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our vehicles and services"
          tag="Help Center"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          faqs={[
            {
              id: "1",
              title: "What is your warranty coverage?",
              content: "We offer comprehensive warranty options on all certified pre-owned vehicles, including powertrain coverage, roadside assistance, and extended protection plans. All new vehicles come with manufacturer warranties."
            },
            {
              id: "2",
              title: "Do you accept trade-ins?",
              content: "Yes, we accept trade-ins on all vehicles. Our appraisers will provide you with a fair market value for your current vehicle, which can be applied toward your purchase."
            },
            {
              id: "3",
              title: "What financing options are available?",
              content: "We offer flexible financing options with competitive rates starting from 0% APR for qualified buyers. We also work with multiple lenders to ensure you get the best possible terms."
            },
            {
              id: "4",
              title: "How long does the purchase process take?",
              content: "Our streamlined process typically takes 2-4 hours from selection to completion. This includes test drive, paperwork, financing, and vehicle setup. We handle everything efficiently without compromising quality."
            },
            {
              id: "5",
              title: "Can I schedule a test drive online?",
              content: "Absolutely! You can schedule a test drive through our website or call us directly. We offer flexible appointment times including evenings and weekends to accommodate your schedule."
            },
            {
              id: "6",
              title: "What is your return policy?",
              content: "We offer a 7-day return policy on all purchases, allowing you to return your vehicle for any reason. We want you to be completely satisfied with your purchase."
            },
            {
              id: "7",
              title: "Do you offer vehicle delivery?",
              content: "Yes, we offer free delivery within 50 miles of our dealership for all purchases. We also provide nationwide shipping options for a competitive rate."
            },
            {
              id: "8",
              title: "How often should I service my vehicle?",
              content: "We recommend following your manufacturer's maintenance schedule, typically every 6 months or 5,000-10,000 miles. Our service department can provide detailed guidance specific to your vehicle."
            }
          ]}
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get in Touch"
          title="Ready to Drive Your Dream Car?"
          description="Contact our sales team today to schedule a test drive, get financing information, or ask any questions about our inventory."
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34my1kGeblbsCcwUUCcjBY9WFkg/uploaded-1765907487356-s55lrmfu.jpg"
          imageAlt="Customer service consultation"
          mediaPosition="right"
          inputPlaceholder="your@email.com"
          buttonText="Schedule Now"
          termsText="We respect your privacy. Unsubscribe at any time. By submitting, you agree to our Terms and Privacy Policy."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="My Live Is Drive"
          copyrightText="© 2025 My Live Is Drive. All rights reserved."
          columns={[
            {
              title: "Inventory",
              items: [
                { label: "New Vehicles", href: "#" },
                { label: "Pre-Owned Cars", href: "#" },
                { label: "Luxury Collection", href: "#" },
                { label: "SUVs & Trucks", href: "#" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Financing", href: "#" },
                { label: "Trade-In Appraisal", href: "#" },
                { label: "Service Center", href: "#" },
                { label: "Warranty", href: "#" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "#" },
                { label: "Contact Us", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Blog", href: "#" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}