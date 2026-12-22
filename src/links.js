import {
  FaWhatsapp,
  FaPhone,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from 'react-icons/fa6'
import GoogleMapsIcon from './GoogleMapsIcon.jsx'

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
  address: 'Ranibari Chowk, Samakhusi, Kathmandu',
  hint: 'Directions & reviews',
  url: 'https://www.google.com/maps/place/Smile+Up+Dental+Clinic/@27.7299845,85.3150995,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb199bf884dbd7:0x19a3ed14f4aaa1e6!8m2!3d27.7299845!4d85.3176744!16s%2Fg%2F11hzx3dhhl',
  icon: GoogleMapsIcon,
}

// "Latest from us" section. Each embed loads only after the visitor taps its tab.
// Set any value to '' to hide that tab.
export const embeds = {
  tiktokUsername: 'smileupnepal',
  // Off for now: Facebook's Page Plugin showed only the page header, not the posts timeline,
  // when tested in Dec 2026. To try it again, set this to 'https://www.facebook.com/prabhat.shrestha.3557'.
  facebookPageUrl: '',
  mapQuery: 'Smile Up Dental Clinic, Samakhusi, Kathmandu',
}
