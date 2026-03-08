import { FaWhatsapp } from "react-icons/fa";
import { Github, Linkedin, Instagram, X, Mail, Phone, MapPin, Building2, Palette, Trees, Store, Brain } from "lucide-react";

// Project Images (Online URLs)
const medicalAppointment = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop";
const emailService = "https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&h=600&fit=crop";
const aiPlatform = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop";
const freelancing = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop";
const projectManagement = "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop";
const svgEditor = "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop";
const portfolioBlog = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop";
const dataScraping = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop";

// Personal Contact Information
export const CONTACT_INFO = {
    email: "hamzarathore0000@gmail.com",
    phone: "+923104484406",
    whatsapp: "+923104484406",
    location: "Lahore, Pakistan",
    name: "Muhammad Hamza",
    title: "Full Stack Developer"
};

// Social Media URLs
export const SOCIAL_LINKS = {
    whatsapp: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    linkedin: "https://www.linkedin.com/in/hamza-rathore",
    instagram: "https://www.instagram.com/hamza_rathore_",
    github: "https://github.com/HamzaRathore"
}

// Contact Information Array for Contact Section
export const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: CONTACT_INFO.location,
      href: "#",
    },
];

// Social Links with Icons and Styling for Navbar
export const socialLinksForNavbar = [
    { 
      name: "GitHub", 
      icon: Github, 
      url: SOCIAL_LINKS.github,
      hoverColor: "hover:text-white hover:bg-gray-800",
      glowEffect: "hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
    },
    { 
      name: "LinkedIn", 
      icon: Linkedin, 
      url: SOCIAL_LINKS.linkedin,
      hoverColor: "hover:text-white hover:bg-blue-600",
      glowEffect: "hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
    },
    { 
      name: "Instagram", 
      icon: Instagram, 
      url: SOCIAL_LINKS.instagram,
      hoverColor: "hover:text-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500",
      glowEffect: "hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
    }
];

// Social Links for Contact & Footer sections
export const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: SOCIAL_LINKS.linkedin,
      hover: "hover:bg-gradient-to-tr hover:from-blue-600 hover:to-cyan-400",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: SOCIAL_LINKS.instagram,
      hover: "hover:bg-gradient-to-tr hover:from-pink-500 hover:via-red-500 hover:to-yellow-500",
    },
    {
      icon: Github,
      label: "Github",
      href: SOCIAL_LINKS.github,
      hover: "hover:bg-gradient-to-tr hover:from-gray-800 hover:via-gray-700 hover:to-black",
    }
];
 

export const projects = [
    {
      id: 1,
      title: "Solvi.com - Medical Appointment Platform",
      category: "Healthcare Platform",
      image: medicalAppointment,
      description: "Doctor and patient appointment booking platform with integrated Stripe payment gateway for secure online transactions.",
      tools: ["Node.js", "Express.js", "MongoDB", "Stripe API", "REST APIs"],
      year: "2025",
      location: "Lahore, Pakistan",
      featured: true
    },
    {
      id: 2,
      title: "MailSend",
      category: "Email Service Platform",
      image: emailService,
      description: "Email delivery platform similar to Postmark with React and Tailwind CSS frontend, and Python backend for robust email processing and analytics.",
      tools: ["TypeScript","React.js", "Tailwind CSS", "Python", "REST APIs"],
      year: "2025",
      location: "Lahore, Pakistan"
    },
    {
      id: 3,
      title: "Propsbot.ai",
      category: "AI Platform Backend",
      image: aiPlatform,
      description: "Backend development for AI-powered platform with robust APIs and optimized database integrations.",
      tools: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      year: "2025",
      location: "Lahore, Pakistan"
    },
    {
      id: 4,
      title: "Inlancing.com",
      category: "Freelancing Platform",
      image: freelancing,
      description: "Full-stack freelancing platform with marketing pages, blog, news, FAQs, and comprehensive admin panel.",
      tools: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      year: "2024-2025",
      location: "Lahore, Pakistan"
    },
    {
      id: 5,
      title: "Genie Map",
      category: "Project Management Platform",
      image: projectManagement,
      description: "Multi-role platform where users can create projects and units.Select Projects on Map, generate brochures. Built with Node.js, Express.js backend and MongoDB database.",
      tools: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      year: "2026",
      location: "Lahore, Pakistan"
    },
    {
      id: 6,
      title: "SVG Editor",
      category: "Web Application",
      image: svgEditor,
      description: "Interactive SVG editor built with React and Tailwind CSS, allowing users to edit SVGs, extract layers, and manipulate elements in various ways.",
      tools: ["React.js", "Tailwind CSS", "SVG Manipulation"],
      year: "2025",
      location: "Lahore, Pakistan"
    },
    {
      id: 7,
      title: "Portfolio & Blog Platform",
      category: "Content Management",
      image: portfolioBlog,
      description: "Modern portfolio and blogging platform with content management system and responsive design.",
      tools: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      year: "2023",
      location: "Lahore, Pakistan"
    },
    {
      id: 8,
      title: "E-Commerce Scraping Tool",
      category: "Data Scraping",
      image: dataScraping,
      description: "Python-based web scraping project targeting major fashion brands like ASOS, Revolve, and Vinted to extract product data and pricing information.",
      tools: ["Python", "BeautifulSoup", "Scrapy", "Selenium"],
      year: "2025",
      location: "Lahore, Pakistan"
    }
  ];


export const projectsDetails = [
    {
      id: 1,
      title: "Solvi.com - Medical Appointment Platform",
      category: "Healthcare Platform",
      image: medicalAppointment,
      description: "Doctor and patient appointment booking platform with integrated Stripe payment gateway for secure online transactions.",
      fullDescription: "Solvi.com is a comprehensive healthcare platform that connects patients with doctors through an intuitive appointment booking system. The platform features secure payment processing via Stripe, real-time availability checking, and comprehensive patient management. Built with modern web technologies, it ensures seamless user experience for both healthcare providers and patients.",
      tools: ["Node.js", "Express.js", "MongoDB", "Stripe API", "REST APIs"],
      year: "2025",
      location: "Lahore, Pakistan",
      featured: true,
      client: "Healthcare Solutions Inc.",
      duration: "6 months",
      budget: "$25,000 - $35,000",
      challenges: [
        "Secure payment integration",
        "Real-time appointment scheduling",
        "HIPAA compliance",
        "Scalable architecture"
      ],
      solutions: [
        "Integrated Stripe payment gateway",
        "Implemented real-time calendar system",
        "Applied security best practices",
        "Used microservices architecture"
      ],
      features: [
        "Online appointment booking",
        "Secure payment processing",
        "Doctor availability management",
        "Patient medical history",
        "Automated reminders",
        "Admin dashboard"
      ],
      gallery: [medicalAppointment, medicalAppointment, medicalAppointment]
    },
    {
      id: 2,
      title: "MailSend",
      category: "Email Service Platform",
      image: emailService,
      description: "Email delivery platform similar to Postmark with React and Tailwind CSS frontend, and Python backend for robust email processing and analytics.",
      fullDescription: "MailSend is a powerful email delivery platform designed to compete with industry leaders like Postmark. The frontend is built with React and Tailwind CSS for a modern, responsive interface, while the backend leverages Python for efficient email processing, analytics, and delivery management. The platform offers comprehensive email tracking, bounce handling, and detailed analytics.",
      tools: ["TypeScript","React.js", "Tailwind CSS", "Python", "REST APIs", "MongoDB"],
      year: "2025",
      location: "Lahore, Pakistan",
      client: "Tech Startup",
      duration: "8 months",
      budget: "$40,000 - $60,000",
      challenges: [
        "High-volume email processing",
        "Real-time analytics",
        "Deliverability optimization",
        "Scalable architecture"
      ],
      solutions: [
        "Implemented async email processing",
        "Built real-time dashboard",
        "Integrated with major email providers",
        "Used cloud-native architecture"
      ],
      features: [
        "Bulk email sending",
        "Real-time delivery tracking",
        "Bounce and complaint handling",
        "Detailed analytics dashboard",
        "SMTP API integration",
        "Template management"
      ],
      gallery: [emailService, emailService, emailService]
    },
    {
      id: 3,
      title: "Propsbot.ai",
      category: "AI Platform Backend",
      image: aiPlatform,
      description: "Backend development for AI-powered platform with robust APIs and optimized database integrations.",
      fullDescription: "Propsbot.ai is an AI-powered platform backend that provides sophisticated API endpoints for machine learning models and data processing. The system handles large-scale data ingestion, model training pipelines, and real-time inference requests. Built with performance and scalability in mind, it serves as the backbone for various AI applications.",
      tools: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Redis"],
      year: "2025",
      location: "Lahore, Pakistan",
      client: "AI Solutions Company",
      duration: "5 months",
      budget: "$30,000 - $45,000",
      challenges: [
        "High-performance API design",
        "Real-time data processing",
        "Model versioning and deployment",
        "Data security and privacy"
      ],
      solutions: [
        "Used message queues for async processing",
        "Built CI/CD for model deployment",
        "Applied encryption and access controls"
      ],
      features: [
        "RESTful and GraphQL APIs",
        "Real-time data streaming",
        "Model management system",
        "Analytics and monitoring",
        "User authentication",
        "Rate limiting and throttling"
      ],
      gallery: [aiPlatform, aiPlatform, aiPlatform]
    },
    {
      id: 4,
      title: "Inlancing.com",
      category: "Freelancing Platform",
      image: freelancing,
      description: "Full-stack freelancing platform with marketing pages, blog, news, FAQs, and comprehensive admin panel.",
      fullDescription: "Inlancing.com is a comprehensive freelancing platform that connects clients with skilled freelancers across various domains. The platform includes marketing pages, a content management system for blogs and news, FAQ sections, and a powerful admin panel for platform management. Built with modern web technologies, it provides a seamless experience for both freelancers and clients.",
      tools: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      year: "2024-2025",
      location: "Lahore, Pakistan",
      client: "Freelance Network",
      duration: "10 months",
      budget: "$50,000 - $70,000",
      challenges: [
        "Complex user role management",
        "Secure payment processing",
        "Content management system",
        "Real-time notifications"
      ],
      solutions: [
        "Implemented role-based access control",
        "Integrated multiple payment gateways",
        "Built custom CMS",
        "Used WebSocket for real-time features"
      ],
      features: [
        "Freelancer and client profiles",
        "Project bidding system",
        "Secure escrow payments",
        "Content management system",
        "Real-time messaging",
        "Admin analytics dashboard"
      ],
      gallery: [freelancing, freelancing, freelancing]
    },
    {
      id: 5,
      title: "Genie Map",
      category: "Project Management Platform",
      image: projectManagement,
      description: "Multi-role platform where users can create projects and units, select projects on map, generate brochures. Built with Node.js, Express.js backend and MongoDB database.",
      fullDescription: "Genie Map is an innovative project management platform with role-based access control. Users can create and manage projects, define units within projects, select locations on interactive maps, and generate professional brochures. The platform supports multiple user roles with different permissions and capabilities, making it suitable for real estate, construction, and project management companies.",
      tools: ["Node.js", "Express.js", "MongoDB", "Leaflet.js", "PDF Generation"],
      year: "2026",
      location: "Lahore, Pakistan",
      client: "Real Estate Company",
      duration: "4 months",
      budget: "$35,000 - $50,000",
      challenges: [
        "Complex role-based permissions",
        "Interactive map integration",
        "Dynamic brochure generation",
        "Multi-tenant architecture"
      ],
      solutions: [
        "Implemented ACL system",
        "Integrated mapping libraries",
        "Built PDF generation engine",
        "Used database sharding"
      ],
      features: [
        "Role-based user management",
        "Interactive project mapping",
        "Dynamic unit creation",
        "Automated brochure generation",
        "Project collaboration tools",
        "Real-time updates"
      ],
      gallery: [projectManagement, projectManagement, projectManagement]
    },
    {
      id: 6,
      title: "SVG Editor",
      category: "Web Application",
      image: svgEditor,
      description: "Interactive SVG editor built with React and Tailwind CSS, allowing users to edit SVGs, extract layers, and manipulate elements in various ways.",
      fullDescription: "The SVG Editor is a powerful web-based application for creating and editing Scalable Vector Graphics. Built entirely with React and Tailwind CSS, it provides an intuitive interface for manipulating SVG elements, extracting and managing layers, applying transformations, and exporting in various formats. The editor supports advanced features like path editing, gradient management, and animation capabilities.",
      tools: ["React.js", "Tailwind CSS", "SVG.js", "Fabric.js"],
      year: "2025",
      location: "Lahore, Pakistan",
      client: "Design Tools Company",
      duration: "4 months",
      budget: "$20,000 - $30,000",
      challenges: [
        "Complex SVG manipulation",
        "Layer management system",
        "Performance optimization",
        "Cross-browser compatibility"
      ],
      solutions: [
        "Used SVG manipulation libraries",
        "Implemented virtual DOM for layers",
        "Applied lazy loading and caching",
        "Extensive browser testing"
      ],
      features: [
        "Drag-and-drop editing",
        "Layer extraction and management",
        "Path and shape manipulation",
        "Gradient and pattern tools",
        "Animation support",
        "Multiple export formats"
      ],
      gallery: [svgEditor, svgEditor, svgEditor]
    },
    {
      id: 7,
      title: "Portfolio & Blog Platform",
      category: "Content Management",
      image: portfolioBlog,
      description: "Modern portfolio and blogging platform with content management system and responsive design.",
      fullDescription: "This portfolio and blogging platform combines a modern design with powerful content management capabilities. Built with React and Tailwind CSS on the frontend, and Node.js with MongoDB on the backend, it provides a seamless experience for content creators. The platform includes advanced features like SEO optimization, social media integration, and analytics tracking.",
      tools: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "SEO Tools"],
      year: "2023",
      location: "Lahore, Pakistan",
      client: "Creative Agency",
      duration: "3 months",
      budget: "$15,000 - $25,000",
      challenges: [
        "SEO optimization",
        "Content management workflow",
        "Performance optimization",
        "Mobile responsiveness"
      ],
      solutions: [
        "Implemented meta tag management",
        "Built custom CMS interface",
        "Applied code splitting and lazy loading",
        "Used responsive design principles"
      ],
      features: [
        "Dynamic content management",
        "SEO optimization tools",
        "Social media integration",
        "Analytics dashboard",
        "Contact forms",
        "Newsletter subscription"
      ],
      gallery: [portfolioBlog, portfolioBlog, portfolioBlog]
    },
    {
      id: 8,
      title: "E-Commerce Scraping Tool",
      category: "Data Scraping",
      image: dataScraping,
      description: "Python-based web scraping project targeting major fashion brands like ASOS, Revolve, and Vinted to extract product data and pricing information.",
      fullDescription: "This comprehensive e-commerce scraping tool is built with Python and targets major fashion brands including ASOS, Revolve, and Vinted. The tool extracts product information, pricing data, inventory status, and customer reviews. It uses advanced techniques to handle anti-scraping measures, rotates proxies, and manages large-scale data extraction while respecting website terms of service.",
      tools: ["Python", "BeautifulSoup", "Scrapy", "Selenium", "Pandas"],
      year: "2025",
      location: "Lahore, Pakistan",
      client: "Data Analytics Company",
      duration: "3 months",
      budget: "$10,000 - $15,000",
      challenges: [
        "Anti-scraping measures",
        "Data quality and consistency",
        "Rate limiting and IP blocking",
        "Large-scale data processing"
      ],
      solutions: [
        "Implemented proxy rotation",
        "Built data validation pipeline",
        "Used headless browsers",
        "Applied distributed scraping"
      ],
      features: [
        "Multi-site scraping",
        "Product data extraction",
        "Price monitoring",
        "Inventory tracking",
        "Review analysis",
        "Data export capabilities"
      ],
      gallery: [dataScraping, dataScraping, dataScraping]
    }
    
  ];