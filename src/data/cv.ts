import { CVData } from '@/types'

export const cv: CVData = {
  name: 'Gianni Mendonça Semedo',
  about: [
    "I grew up in Rotterdam, The Netherlands. A diverse city, and coming from a mixed cultural background myself, I learned early that there are different ways to see the world. And through my work I want to connect these different views. With my experience in development, design, research, strategy and marketing, I look at a problem from every side, and bring those sides together into one clear direction.",
    "I prefer a direct approach, with communication and kindness at its core. My inspiration comes from fashion, fiction, music and nature. Places where creative boundaries are pushed. It's what gives me the energy to get results. And what gives me the energy to connect people.",
  ],
  education: [
    {
      lead: 'BASc',
      title: 'Creative Media and Game Technologies',
      organization: 'Hogeschool Rotterdam',
      note: 'Graduated with a 10',
    },
    { lead: 'Minor', title: 'Digital Marketing', organization: 'Rotterdam Business School' },
    { lead: 'HAVO', title: 'Higher General Secondary Education', organization: 'Libanon Lyceum' },
  ],
  involvedWith: [
    { name: 'CSI-Fresh Logistics', logo: '/images/brands/csi-fresh.png' },
    { name: 'FiDocs B.V.', logo: '/images/brands/fidocs.png' },
    { name: 'Jem-id', logo: '/images/brands/jem-id.png' },
    { name: 'Louvels.dev', logo: '/images/brands/louvels.png' },
    { name: 'Marlog Automotive', logo: '/images/brands/marlog.png' },
    { name: 'NursiTree', logo: '/images/brands/nursitree.png' },
    { name: 'Outlier.ai', logo: '/images/brands/outlier.svg' },
    { name: 'Skai Customs', logo: '/images/brands/skai-customs.svg' },
    { name: 'SoundCheckd', logo: '/images/brands/soundcheckd.svg' },
    { name: 'Storax B.V.', logo: '/images/brands/storax.svg' },
    { name: 'Tilburgse Voedselbank', logo: '/images/brands/voedselbank-tilburg.png' },
    { name: 'Van der Haas Transport', logo: '/images/brands/van-der-haas.png' },
  ],
  cvPdfPath: '/cv/CV-GianniMS.pdf',
  email: 'giannims2002@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/gianni-mendon%C3%A7a-semedo-447667234/',
    instagram: 'https://www.instagram.com/gianni.test',
  },
}
