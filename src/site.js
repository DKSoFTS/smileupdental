// Facts about the clinic, used for search-engine structured data (schema.org JSON-LD).
// Keep these in step with the meta tags in index.html.

export const SITE_URL = 'https://dksofts.github.io/smileupdental/'

export const clinic = {
  name: 'Smile Up Dental Clinic',
  legalName: 'Smile Up Dental Clinic Pvt. Ltd.',
  description:
    'Dental clinic in Ranibari Chowk, Samakhusi, Kathmandu, Nepal, with experienced NMC-registered dentists. Established in 2017.',
  telephone: '+977-9846057938',
  email: 'smileupnepal@gmail.com',
  foundingDate: '2017',
  address: {
    streetAddress: 'Ranibari Chowk, Samakhusi',
    addressLocality: 'Kathmandu',
    addressRegion: 'Bagmati Province',
    addressCountry: 'NP',
  },
  geo: { latitude: 27.7299845, longitude: 85.3176744 },
  mapUrl:
    'https://www.google.com/maps/place/Smile+Up+Dental+Clinic/@27.7299845,85.3150995,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb199bf884dbd7:0x19a3ed14f4aaa1e6!8m2!3d27.7299845!4d85.3176744!16s%2Fg%2F11hzx3dhhl',
  profiles: [
    'https://www.facebook.com/prabhat.shrestha.3557',
    'https://www.instagram.com/smile.updentalclinic',
    'https://www.tiktok.com/@smileupnepal',
  ],
}

export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${SITE_URL}#clinic`,
    name: clinic.name,
    legalName: clinic.legalName,
    description: clinic.description,
    url: SITE_URL,
    telephone: clinic.telephone,
    email: clinic.email,
    foundingDate: clinic.foundingDate,
    image: `${SITE_URL}og-image.jpg`,
    logo: `${SITE_URL}apple-touch-icon.png`,
    address: { '@type': 'PostalAddress', ...clinic.address },
    geo: { '@type': 'GeoCoordinates', ...clinic.geo },
    hasMap: clinic.mapUrl,
    sameAs: clinic.profiles,
    areaServed: { '@type': 'City', name: 'Kathmandu' },
  }
}
