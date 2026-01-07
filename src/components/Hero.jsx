import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-wrapper">
      <div className="container">
        <div className="hero grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker mb-2">Xin chào, tôi là</div>
            <h1 className="title-large font-bold">Hoàng Văn Trung — Front-End Developer</h1>
            <p className="lead mb-6 fade-in">Tôi thiết kế và phát triển giao diện web hiện đại, tối ưu trải nghiệm người dùng và hiệu năng. Tôi kết hợp UI tinh tế với code sạch để tạo ra sản phẩm ấn tượng.</p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">Liên hệ ngay</a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="glass w-64 h-64 flex items-center justify-center rounded-2xl text-6xl">💻</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;