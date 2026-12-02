export const siteConfig = {
  businessName: 'Driver On Call Agency',
  domain: 'https://driveroncall.online',
  location: 'Kottakkal, Malappuram, Kerala, India',
  phone: 'PLACEHOLDER - add business phone number',
  whatsappNumber: '',
  email: 'PLACEHOLDER - add business email',
  address: 'PLACEHOLDER - add full office address, Kottakkal, Malappuram, Kerala',
  minimumDriverBooking: 500,
}

export const whatsappLink = siteConfig.whatsappNumber
  ? `https://wa.me/${siteConfig.whatsappNumber}`
  : '/contact'
