import React, { useEffect } from 'react';
import { SKILLS } from '../constants/data';
import SkillCard from './SkillCard';
import '../styles/Skills.css';

const Skills = () => {
  useEffect(() => {
    // Animation trigger if needed
    requestAnimationFrame(() => {
      document.querySelectorAll('.skill-card').forEach(el => {
        el.style.animation = 'fadeIn 0.7s ease both';
      });
    });
  }, []);

  return (
    <section id="skills" className="skills-wrapper">
      <div className="container">
        <h2 className="text-4xl font-bold mb-6 text-center">Kỹ năng Business Analyst</h2>
        <p className="lead text-center mb-8">Tôi tập trung vào phân tích nghiệp vụ, tối ưu quy trình và hỗ trợ ra quyết định dựa trên dữ liệu và KPI thực tế.</p>

        <div className="skills-container">
          {SKILLS.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;