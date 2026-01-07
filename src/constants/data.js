// src/constants/data.js - Tất cả dữ liệu được centralize ở đây

export const CONTACT_INFO = {
  email: 'trungboydh@gmail.com',
  phone: '0886 826 911',
  facebook: 'https://www.facebook.com/trung.van.850712?locale=vi_VN',
  github: 'https://github.com/TrungZic'
};

export const PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Ứng dụng mua sắm trực tuyến với chức năng giỏ hàng và thanh toán',
    image: '🛒',
    github: CONTACT_INFO.github,
    demo: '#'
  },
  {
    id: 2,
    title: 'new-dashboard',
    description: 'Bảng điều khiển hiện đại với visualizations và real-time data',
    image: '📊',
    github: CONTACT_INFO.github,
    demo: '#'
  },
  {
    id: 3,
    title: 'Weather App',
    description: 'Ứng dụng dự báo thời tiết sử dụng API OpenWeather',
    image: '🌤️',
    github: CONTACT_INFO.github,
    demo: '#'
  }
];

export const SKILLS = [
  {
    id: 1,
    name: 'HTML & CSS',
    emoji: '🧩',
    level: 95,
    desc: 'Semantic markup & responsive layout'
  },
  {
    id: 2,
    name: 'JavaScript',
    emoji: '⚡',
    level: 90,
    desc: 'ES6+, DOM, async patterns'
  },
  {
    id: 3,
    name: 'React',
    emoji: '⚛️',
    level: 88,
    desc: 'Components, hooks, state management'
  },
  {
    id: 4,
    name: 'Tailwind CSS',
    emoji: '🎨',
    level: 85,
    desc: 'Utility-first design & theming'
  },
  {
    id: 5,
    name: 'Accessibility',
    emoji: '♿',
    level: 78,
    desc: 'ARIA, keyboard navigation'
  },
  {
    id: 6,
    name: 'Performance',
    emoji: '🚀',
    level: 80,
    desc: 'Optimizations & best practices'
  }
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'projects', label: 'Dự án' },
  { id: 'contact', label: 'Liên hệ' }
];
