import React, { useState } from 'react';
import { Mail, Github, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants/data';
import ContactLink from './ContactLink';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }
    alert('Cảm ơn bạn đã gửi tin nhắn! Tôi sẽ phản hồi sớm nhất.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="text-4xl font-bold mb-4 text-center">Hãy trao đổi về dự án</h2>
        <p className="text-[--muted] mb-8 text-center">Tôi sẵn sàng hỗ trợ phân tích nghiệp vụ, tối ưu quy trình và xây dựng roadmap dựa trên dữ liệu.</p>

        <div className="contact-links">
          <div className="contact-links-row">
            <ContactLink icon={Mail} label={CONTACT_INFO.email} href={`mailto:${CONTACT_INFO.email}`} isEmail={true} />
            <ContactLink icon={Phone} label={CONTACT_INFO.phone} href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`} />
            <ContactLink emoji="📘" label="Facebook" href={CONTACT_INFO.facebook} />
            <ContactLink icon={Github} label="GitHub" href={CONTACT_INFO.github} />
          </div>
        </div>

        <div className="contact-form">
          <form onSubmit={handleSubmit} className="form-group">
            <input name="name" placeholder="Tên" value={formData.name} onChange={handleChange} className="form-input" />
            <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} className="form-input" />
            <textarea name="message" rows="6" placeholder="Tin nhắn" value={formData.message} onChange={handleChange} className="form-textarea" />
            <div className="form-actions">
              <button type="submit" className="btn-primary px-6 py-3">Gửi tin nhắn</button>
              <a href={`mailto:${CONTACT_INFO.email}`} className="btn-ghost flex items-center gap-2 px-5 py-3"><Mail size={16} /> Email</a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;