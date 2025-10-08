import {
  RiBankCardLine,
  RiBarChart2Fill,
  RiBuilding2Line,
  RiDownload2Fill,
  RiFacebookFill,
  RiFlashlightLine,
  RiInstagramLine,
  RiLink,
  RiLinkedinBoxFill,
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiShieldLine,
  RiTeamLine,
  RiTimeLine,
  RiTwitterFill,
  RiVipCrownLine,
} from "@remixicon/react";

export const navItems = [
  {
    id: 1,
    label: "Home",
    href: "#",
    active: true,
  },
  {
    id: 2,
    label: "Features",
    href: "#",
  },
  {
    id: 3,
    label: "Pricing",
    href: "#",
  },

  {
    id: 4,
    label: "Contact",
    href: "#",
  },
];

export const featuresItems = [
  {
    id: 1,
    icon: RiBarChart2Fill,
    title: "Smart Financial Analytics",
    text: "Get real-time insights into your cash flow, profit margins, and growth trends with AI-powered analytics that help you make data-driven decisions.",
  },
  {
    id: 2,
    icon: RiShieldLine,
    title: "Bank-Grade Security",
    text: "Your financial data is protected with 256-bit encryption, multi-factor authentication, and compliance with SOC 2 Type II standards.",
  },
  {
    id: 3,
    icon: RiFlashlightLine,
    title: "Automated Workflows",
    text: "Streamline your accounting processes with intelligent automation for invoicing, expense categorization, and financial reporting.",
  },
  {
    id: 4,
    icon: RiTeamLine,
    title: "Team Collaboration",
    text: "Invite your team members, accountant, and advisors to collaborate seamlessly with role-based access and real-time updates.",
  },
  {
    id: 5,
    icon: RiBankCardLine,
    title: "Multi-Account Management",
    text: "Connect all your business accounts, credit cards, and payment platforms in one unified dashboard for complete visibility.",
  },
  {
    id: 6,
    icon: RiTimeLine,
    title: "Time-Saving Reports",
    text: "Generate professional financial reports, tax summaries, and investor updates in minutes, not hours.",
  },
];

export const allInOneItems = [
  "Multi-account synchronization",
  "Automated expense categorization",
  "Predictive cash flow forecasting",
  "Team collaboration tools",
  "Custom financial reporting",
  "Tax preparation assistance",
];

export const howItWorksItems = [
  {
    id: 1,
    title: "Download & Setup",
    text: "Get started in under 2 minutes. Download the app, create your account, and connect your business accounts securely with bank-level encryption.",
    icon: RiDownload2Fill,
  },
  {
    id: 2,
    title: "Connect Your Accounts",
    text: "Link your bank accounts, credit cards, and payment platforms. Our secure API integrations work with 12,000+ financial institutions worldwide.",
    icon: RiLink,
  },
  {
    id: 3,
    title: "Track & Optimize",
    text: "Watch your financial insights come to life. Get automated reports, spending alerts, and AI-powered recommendations to grow your business.",
    icon: RiBarChart2Fill,
  },
];

export const statusItems = [
  {
    id: 1,
    number: "2,500+",
    label: "Active Businesses",
    description: "Growing companies trust out platform",
  },
  {
    id: 2,
    number: "$2.4B",
    label: "Transactions Processed",
    description: "Secure financial data management",
  },
  {
    id: 3,
    number: "40%",
    label: "Time Saved",
    description: "Average reduction in manual work",
  },
  {
    id: 4,
    number: "99.9%",
    label: "uptime Guarentee",
    description: "Always available when you need it",
  },
];

export const testimonialsItems = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia labore, accusamus velit corporis dolor deleniti quas veniam dignissimos numquam magnam!",
    image: "/images/image-1.png",
    name: "John Smith",
    position: "CEO & Co-founder",
    company: "TechNova Solutions",
    rating: 5,
  },
  {
    id: 2,
    text: "dolor sit amet consectetur adipisicing elit. Officia labore, accusamus velit corporis dolor deleniti quas veniam dignissimos numquam magnam!",
    image: "/images/image-2.png",
    name: "Marcus Rodriguez",
    position: "CFO",
    company: "GrowthLabs Inc",
    rating: 5,
  },
  {
    id: 3,
    text: "adipisicing elit Lorem ipsum dolor sit amet consectetur. Officia labore, accusamus velit corporis dolor deleniti quas veniam dignissimos numquam magnam!",
    name: "Mark brooks",
    position: "Founder",
    company: "Sustainable Ventures",
    rating: 5,
    image: "/images/image-3.png",
  },
];

export const pricingItems = [
  {
    id: 1,
    title: "Starter",
    text: "Perfect for freelancers and small businesses just getting started with financial management.",
    price: 19,
    icon: RiFlashlightLine,
    popular: false,
    list: [
      { label: "Up to 3 connected accounts" },
      { label: "Basic expense tracking" },
      { label: "Monthly financial reports" },
      { label: "Mobile app access" },
      { label: "Email support" },
      { label: "1 team member" },
    ],
    btn: "Start Free Trial",
    highlight: "Most affordable",
  },
  {
    id: 2,
    title: "Professional",
    text: "Ideal for growing businesses that need advanced features and team collaboration.",
    price: 49,
    icon: RiBuilding2Line,
    popular: true,
    list: [
      { label: "Unlimited connected accounts" },
      { label: "AI-powered insights & forecasting" },
      { label: "Real-time reporting & analytics" },
      { label: "Team collaboration (up to 10 users)" },
      { label: "Advanced security features" },
      { label: "Priority support & onboarding" },
      { label: "Custom integrations" },
      { label: "Tax preparation tools" },
    ],
    btn: "Get Started",
    highlight: "Best value",
  },
  {
    id: 3,
    title: "Enterprise",
    text: "Comprehensive solution for large organizations with complex financial needs.",
    price: 149,
    icon: RiVipCrownLine,
    popular: false,
    list: [
      { label: "Everything in Professional" },
      { label: "Unlimited team members" },
      { label: "Multi-entity management" },
      { label: "Advanced compliance tools" },
      { label: "Dedicated account manager" },
      { label: "Custom workflows & automation" },
      { label: "White-label options" },
      { label: "24/7 phone support" },
    ],
    btn: "Contact Sales",
    highlight: "Full-featured",
  },
];

export const contactInfoItems = [
  {
    id: 1,
    icon: RiMailLine,
    label: "hello@kinglo.com",
  },
  {
    id: 2,
    icon: RiPhoneLine,
    label: "+123000000000",
  },
  {
    id: 3,
    icon: RiMapPinLine,
    label: "San Francisco,CA",
  },
];

export const footerListItems = [
  {
    id: 1,
    title: "Product",
    list: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Integrations", href: "#integrations" },
      { label: "API Documentation", href: "#api" },
      { label: "Mobile Apps", href: "#mobile" },
      { label: "What's New", href: "#updates" },
    ],
  },
  {
    id: 3,
    title: "Resources",
    list: [
      { label: "Help Center", href: "#help" },
      { label: "Getting Started", href: "#guide" },
      { label: "Financial Blog", href: "#blog" },
      { label: "Webinars", href: "#webinars" },
      { label: "Templates", href: "#templates" },
      { label: "Community", href: "#community" },
    ],
  },
  {
    id: 4,
    title: "Legal",
    list: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookie Policy", href: "#cookies" },
      { label: "Security", href: "#security" },
      { label: "Compliance", href: "#compliance" },
    ],
  },
];

export const socailProfiles = [
  {
    id: 1,
    icon: RiFacebookFill,
  },
  {
    id: 2,
    icon: RiTwitterFill,
  },
  {
    id: 3,
    icon: RiInstagramLine,
  },
  {
    id: 4,
    icon: RiLinkedinBoxFill,
  },
];
