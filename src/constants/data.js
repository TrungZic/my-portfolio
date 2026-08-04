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
    name: 'Programming Basics',
    emoji: '💻',
    level: 75,
    desc: 'Có kiến thức cơ bản về lập trình và khả năng hiểu logic ứng dụng'
  },
  {
    id: 2,
    name: 'Requirement Analysis',
    emoji: '📋',
    level: 92,
    desc: 'Hiểu và phân tích yêu cầu kinh doanh bằng BRD, SRS, User Story, Use Case và Activity Diagram'
  },
  {
    id: 3,
    name: 'OOP & API',
    emoji: '🔌',
    level: 78,
    desc: 'Nắm được khái niệm OOP và hiểu cơ bản về API trong phát triển hệ thống'
  },
  {
    id: 4,
    name: 'SQL',
    emoji: '🗃️',
    level: 80,
    desc: 'Có hiểu biết cơ bản về SQL để truy vấn và phân tích dữ liệu'
  },
  {
    id: 5,
    name: 'Git & GitHub',
    emoji: '🧰',
    level: 72,
    desc: 'Biết cách làm việc cơ bản với git và github trong quy trình quản lý mã nguồn'
  },
  {
    id: 6,
    name: 'Analysis & Planning',
    emoji: '🧭',
    level: 88,
    desc: 'Có khả năng phân tích, lên kế hoạch và tổ chức công việc hiệu quả'
  }
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'projects', label: 'Dự án' },
  { id: 'contact', label: 'Liên hệ' }
];
