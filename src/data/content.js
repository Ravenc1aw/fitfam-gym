export const navItems = [
  { to: '/',           label: 'Home' },
  { to: '/about',      label: 'About' },
  { to: '/programs',   label: 'Programs' },
  { to: '/gallery',    label: 'Gallery' },
  { to: '/membership', label: 'Membership' },
  { to: '/contact',    label: 'Contact' },
];

export const stats = [
  { value: '800+',     label: 'ACTIVE MEMBERS' },
  { value: '6',        label: 'CORE PROGRAMS' },
  { value: '12',       label: 'COACHES & TRAINERS' },
  { value: '4.30AM–8PM', label: 'OPEN DAILY' },
];

export const services = [
  {
    mark: '01',
    title: 'Aerobics',
    body: 'High-energy group sessions that build cardio endurance and torch calories to music.',
    image: '/images/programs/aerobics.jpeg',
  },
  {
    mark: '02',
    title: 'Cycling',
    body: 'Indoor studio rides with coached intervals for every fitness level, beginner to race-ready.',
    image: '/images/programs/cycling.jpeg',
  },
  {
    mark: '03',
    title: 'Kickboxing',
    body: 'Full-body striking workouts that build power, coordination, and serious stress relief.',
    image: '/images/programs/kickboxing.jpeg',
  },
  {
    mark: '04',
    title: 'Nutrition Consulting',
    body: 'One-on-one guidance to build an eating plan that actually fits your goals and your life.',
    image: '/images/programs/nutrition.jpeg',
  },
  {
    mark: '05',
    title: 'Personal Training',
    body: 'Custom programming and hands-on coaching, one-on-one, for faster and safer progress.',
    image: '/images/programs/personal-training.jpeg',
  },
  {
    mark: '06',
    title: 'Martial Arts',
    body: 'Structured training in technique, discipline, and self-defense — for beginners and experienced students alike.',
    image: '/images/programs/martial-arts.jpeg',
  },
];

export const galleryItems = [
  { src: '/images/gallery/one.jpeg',   alt: 'Weight room with dumbbell racks' },
  { src: '/images/gallery/two.jpeg',   alt: 'Member mid-set on the bench press' },
  { src: '/images/gallery/three.jpeg', alt: 'Group aerobics class in progress' },
  { src: '/images/gallery/four.jpeg',  alt: 'Indoor cycling studio' },
  { src: '/images/gallery/five.jpeg',  alt: 'Coach spotting a kickboxing session' },
];

export const plans = [
  {
    tag: 'BASIC',
    name: 'Starter',
    price: 'KSh 2,500',
    per: '/mo',
    features: [
      'Full gym floor access',
      '2 group classes / week',
      'Locker room access',
      'Free fitness assessment',
    ],
    featured: false,
  },
  {
    tag: 'MOST POPULAR',
    name: 'Fit Fam',
    price: 'KSh 4,800',
    per: '/mo',
    features: [
      'Unlimited gym floor access',
      'Unlimited group classes',
      '1 personal training session / mo',
      'Nutrition check-in',
    ],
    featured: true,
  },
  {
    tag: 'ALL ACCESS',
    name: 'Elite',
    price: 'KSh 8,000',
    per: '/mo',
    features: [
      'Everything in Fit Fam',
      '4 personal training sessions / mo',
      'Full nutrition consulting plan',
      '2 private lessons / mo',
    ],
    featured: false,
  },
];

export const contactInfo = {
  address: 'Paramount Plaza, 5th Floor, Kipande Road, Ngara Rd, Nairobi',
  phone: '+254 700 356 420',
  whatsapp: '254700356420',
  email: 'hello@fitfamgym.example',
  hours: 'Mon–Fri 4:30am–8:30pm · Sat 7am–6pm · Sun 9am–4pm',
  hoursByDay: [
    { day: 'Mon–Fri',  time: '4:30am–8:30pm' },
    { day: 'Saturday',  time: '7am–6pm' },
    { day: 'Sunday',    time: '9am–4pm' },
  ],

  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3988.8266723233587!2d36.8185907!3d-1.2774645!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f17adeaca19b1%3A0xeb9658dfc03437f2!2sFit%20Fam%20Gym%20%26%20Fitness%20Center!5e0!3m2!1sen!2ske!4v1790146705439!5m2!1sen!2ske',
  googleMapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=Fit+Fam+Gym+%26+Fitness+Center+Nairobi',
  socials: [
    { name: 'Instagram', href: 'https://instagram.com/fitfamke' },
    { name: 'Facebook',  href: 'https://facebook.com/fitfamke' },
  ],
};