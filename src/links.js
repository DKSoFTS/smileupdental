import {
  FaWhatsapp,
  FaPhone,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaLocationDot,
} from 'react-icons/fa6'

// Edit this list to add, remove or reorder links. Entries with an empty `url` are hidden.
export const links = [
  {
    label: 'Chat on WhatsApp',
    hint: 'Book an appointment',
    url: 'https://wa.me/message/TYNE7N4PZRQZJ1',
    icon: FaWhatsapp,
    iconClass: 'bg-[#25D366] text-white',
    primary: true,
  },
  {
    label: 'Call us',
    hint: '+977 984-6057938',
    url: 'tel:+9779846057938',
    icon: FaPhone,
    iconClass: 'bg-cyan-600 text-white',
    primary: true,
  },
  {
    label: 'Facebook',
    hint: 'Updates & offers',
    url: 'https://www.facebook.com/share/1Co5dWBJwq/?mibextid=wwXIfr',
    icon: FaFacebookF,
    iconClass: 'bg-[#1877F2] text-white',
  },
  {
    label: 'Instagram',
    hint: '@smile.updentalclinic',
    url: 'https://www.instagram.com/smile.updentalclinic',
    icon: FaInstagram,
    iconClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
  },
  {
    label: 'TikTok',
    hint: '@smileupnepal',
    url: 'https://www.tiktok.com/@smileupnepal',
    icon: FaTiktok,
    iconClass: 'bg-black text-white',
  },
  {
    label: 'Find us on Google',
    hint: 'Directions & reviews',
    url: 'https://share.google/CR1WqM7lkGxtxfVcv',
    icon: FaLocationDot,
    iconClass: 'bg-[#EA4335] text-white',
  },
]
