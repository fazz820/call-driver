export const SITE_URL = "https://driveroncall.online";
export const SITE_NAME = "Driver On Call Agency";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-fallback.svg`;

export const BUSINESS = {
  name: SITE_NAME,
  description:
    "Professional driver-on-call service for your own car in Kerala, with primary focus on Kottakkal to Kozhikode and enquiries in nearby areas. Availability is confirmed before every trip.",
  telephone: "+91 79092 51054",
  email: "info@calldriveragency.com",
  address: {
    streetAddress: "Thalakkadathur, Tirur, Kerala, India",
    addressLocality: "Tirur",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Kozhikode" },
    { "@type": "City", name: "Calicut" },
    { "@type": "City", name: "Kottakkal" },
    { "@type": "City", name: "Malappuram" },
    { "@type": "City", name: "Tirur" },
    { "@type": "Place", name: "Feroke" },
    { "@type": "Place", name: "Ramanattukara" },
    { "@type": "Place", name: "Kondotty" },
    { "@type": "Place", name: "Kunnamangalam" },
    { "@type": "Place", name: "Beypore" },
    { "@type": "City", name: "Ernakulam" },
    { "@type": "City", name: "Kochi" },
    { "@type": "State", name: "Kerala" },
  ],
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    image: DEFAULT_OG_IMAGE,
    priceRange: "INR",
    areaServed: BUSINESS.areaServed,
    address: { "@type": "PostalAddress", ...BUSINESS.address },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    serviceType: "Driver on call for customer-owned vehicles",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function serviceSchema(name, description, path) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "State", name: "Kerala" },
    url: `${SITE_URL}${path}`,
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export const FAQ_ITEMS = [
  {
    question: "What is a driver-on-call service?",
    answer: "A driver-on-call service provides a professional driver for your own car. You keep your vehicle and travel with a driver who handles the drive, so you can rest, work, or spend time with family on the way.",
  },
  {
    question: "Which areas do you serve in Kerala?",
    answer: "Our primary route is Kottakkal to Kozhikode. We also take driver service enquiries in Kozhikode/Calicut, Malappuram, Tirur, Feroke, Ramanattukara, Kondotty, Kunnamangalam, Beypore and Ernakulam/Kochi. Coverage depends on the trip and driver availability, so please contact us to confirm.",
  },
  {
    question: "Do I need to provide the car?",
    answer: "Yes. Driver On Call Agency provides a driver for your own car. We are not a car rental company. This lets you travel in your own vehicle with a professional driver at the wheel.",
  },
  {
    question: "How do I request a driver?",
    answer: "You can call or WhatsApp us, or submit a booking request with your pickup, destination, service and preferred time. Our team will confirm availability and next steps.",
  },
  {
    question: "Can I book a driver for the Kottakkal to Kozhikode route?",
    answer: "Yes, subject to availability. Kottakkal to Kozhikode is one of our most requested routes. Share your pickup point, destination and travel time so we can confirm a suitable driver.",
  },
  {
    question: "Are drivers verified?",
    answer: "Drivers register with licence and profile details, and our team reviews profiles before coordinating trips. If you have specific trip requirements, contact us before booking.",
  },
  {
    question: "How is the fare calculated?",
    answer: "The fare depends on the service you choose. The listed service price is shown during booking before you confirm. If you need help selecting the right service, contact our team.",
  },
  {
    question: "Can I book airport, outstation, or family function trips?",
    answer: "Yes, subject to availability. We handle local trips, airport transfers, outstation travel, hospital visits and family functions. Share your trip details and we will confirm the best available option.",
  },
  {
    question: "Can I hire a driver in Kozhikode or Calicut for my own car?",
    answer: "Yes, subject to availability. You can request a call driver in Kozhikode or Calicut for your own car for local trips, family travel, one-day plans or outstation journeys. We confirm driver availability before the trip.",
  },
  {
    question: "Do you take driver enquiries in Feroke, Ramanattukara, Kondotty, Kunnamangalam or Beypore?",
    answer: "Yes, we take driver-on-call enquiries in these nearby areas around Kozhikode and Malappuram. These are handled as availability-based enquiries, not guaranteed coverage claims, so please contact us to confirm your trip.",
  },
];
