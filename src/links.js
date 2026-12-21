import {
  FaWhatsapp,
  FaPhone,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaLocationDot,
} from 'react-icons/fa6'

// Edit these lists to add, remove or reorder links. Entries with an empty `url` are hidden.

// Big filled buttons at the top.
export const primaryLinks = [
  {
    label: 'WhatsApp',
    hint: 'Book a visit',
    url: 'https://wa.me/message/TYNE7N4PZRQZJ1',
    icon: FaWhatsapp,
    className: 'bg-gradient-to-br from-[#2BE07A] to-[#16A34A] shadow-green-600/30',
  },
  {
    label: 'Call us',
    hint: '984-6057938',
    url: 'tel:+9779846057938',
    icon: FaPhone,
    className: 'bg-gradient-to-br from-cyan-500 to-teal-700 shadow-teal-700/30',
  },
]

// Tiles under "Follow us".
export const socialLinks = [
  {
    label: 'Facebook',
    hint: 'News & offers',
    url: 'https://www.facebook.com/share/1Co5dWBJwq/?mibextid=wwXIfr',
    icon: FaFacebookF,
    iconClass: 'bg-[#1877F2]',
  },
  {
    label: 'Instagram',
    hint: 'Smiles & stories',
    url: 'https://www.instagram.com/smile.updentalclinic',
    icon: FaInstagram,
    iconClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  },
  {
    label: 'TikTok',
    hint: 'Short videos',
    url: 'https://www.tiktok.com/@smileupnepal',
    icon: FaTiktok,
    iconClass: 'bg-black',
  },
]

// The "Visit us" card.
export const location = {
  label: 'Visit the clinic',
  address: 'Ranibari, Samakhusi, Kathmandu',
  hint: 'Directions & reviews',
  url: 'https://share.google/CR1WqM7lkGxtxfVcv',
  icon: FaLocationDot,
}
