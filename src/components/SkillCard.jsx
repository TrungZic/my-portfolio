// src/components/SkillCard.jsx - Sub-component cho skill item
import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card">
      <div className="skill-header">
        <div className="skill-icon">{skill.emoji}</div>
        <div className="skill-info">
          <div className="skill-name">{skill.name}</div>
          <div className="skill-desc">{skill.desc}</div>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
