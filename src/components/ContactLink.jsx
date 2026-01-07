// src/components/ContactLink.jsx - Sub-component cho contact item
import React from 'react';

const ContactLink = ({ icon: Icon, label, href, emoji, isEmail = false }) => {
  const baseClass = 'contact-link';
  const emailClass = isEmail ? 'contact-link.email' : '';

  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${baseClass} ${isEmail ? 'email' : ''}`}>
      {Icon ? <Icon size={18} /> : <span style={{ fontSize: 18 }}>{emoji}</span>}
      <span className="font-medium">{label}</span>
    </a>
  );
};

export default ContactLink;
