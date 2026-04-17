'use client';

import { useState } from 'react';

const CslHomepage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('메시지가 전송되었습니다!');
    setFormData({ name: '', email: '', message: '' });
  };

  // 갤러리 데이터
  const gallery = [
    { id: 1, title: '이벤트 1', image: 'https://via.placeholder.com/400x300?text=Event+1' },
    { id: 2, title: '이벤트 2', image: 'https://via.placeholder.com/400x300?text=Event+2' },
    { id: 3, title: '이벤트 3', image: 'https://via.placeholder.com/400x300?text=Event+3' },
    { id: 4, title: '이벤트 4', image: 'https://via.placeholder.com/400x300?text=Event+4' },
    { id: 5, title: '이벤트 5', image: 'https://via.placeholder.com/400x300?text=Event+5' },
    { id: 6, title: '이벤트 6', image: 'https://via.placeholder.com/400x300?text=Event+6' },
  ];

  // 팀 연혁
  const timeline = [
    { year: '2020', event: 'CSL 팀 창단' },
    { year: '2021', event: '첫 정규 이벤트 개최' },
    { year: '2022', event: '국내 코스플레이 대회 우승' },
    { year: '2023', event: '인터넷 팬덤 확대' },
    { year: '2024', event: '국제 무대 진출' },
    { year: '2025', event: '프로페셔널 팀으로 발전' },
  ];

  // 팀 멤버
  const members = [
    {
      id: 1,
      name: 'aja',
      role: 'Model',
      image: '/members/aja.jpg',
      description: '뛰어난 무대 장악력과 표현력으로 청중을 매료시킵니다.',
    },
    {
      id: 2,
      name: 'hanga',
      role: 'Model',
      image: '/members/hanga.jpg',
      description: '우아한 스타일링과 완벽한 의상 표현의 전문가입니다.',
    },
    {
      id: 3,
      name: 'rua',
      role: 'Model',
      image: '/members/rua.jpg',
      description: '창의적인 아이디어와 세밀한 디테일로 작품을 완성합니다.',
    },
  ];

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-3xl font-bold tracking-widest">
            <span className="text-cyan-400">CSL</span>
          </div>
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li>
              <a href="#hero" className="hover:text-cyan-400 transition">
                홈
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-cyan-400 transition">
                갤러리
              </a>
            </li>
            <li>
              <a href="#timeline" className="hover:text-cyan-400 transition">
                연혁
              </a>
            </li>
            <li>
              <a href="#members" className="hover:text-cyan-400 transition">
                멤버
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400 transition">
                컨택트
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden"
      >
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent opacity-50" />

        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="cyan" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-6 text-white">
            CSL
          </h1>
          <p className="text-2xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Cosplay Studio Legend
            </span>
          </p>
          <p className="text-cyan-400/80 text-lg md:text-xl mb-12 font-light">
            우리는 창의성과 열정으로 무대를 밝히는 코스플레이 팀입니다
          </p>

          {/* CTA Button */}
          <div className="flex gap-6 justify-center flex-wrap">
            <button className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-lg hover:bg-cyan-400 transition transform hover:scale-105 shadow-lg shadow-cyan-500/50">
              갤러리 보기
            </button>
            <button className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition">
              더 알아보기
            </button>
          </div>

          {/* Floating elements */}
          <div className="mt-20 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-400">50+</div>
              <p className="text-gray-400 text-sm mt-2">완성된 의상</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400">100+</div>
              <p className="text-gray-400 text-sm mt-2">이벤트 참가</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400">10+</div>
              <p className="text-gray-400 text-sm mt-2">팀 멤버</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              갤러리
            </span>
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg">
            CSL의 다양한 작품과 이벤트들
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gallery.map(item => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-xl border border-cyan-500/30 hover:border-cyan-500 transition"
              >
                <div className="aspect-video bg-gray-800 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-6">
                  <h3 className="text-xl font-bold text-cyan-400">{item.title}</h3>
                </div>
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              팀 연혁
            </span>
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg">
            CSL의 성장 여정
          </p>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-8 relative">
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-cyan-500 rounded-full border-4 border-black z-10 relative" />
                  {index !== timeline.length - 1 && (
                    <div className="w-1 h-24 bg-gradient-to-b from-cyan-500/50 to-transparent mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8 flex-1 border-l border-cyan-500/30 pl-8 pt-2">
                  <div className="text-3xl font-black text-cyan-400 mb-2">{item.year}</div>
                  <p className="text-gray-300 text-lg font-medium">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Members Section */}
      <section id="members" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              팀 멤버
            </span>
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg">
            CSL을 빛내는 뛰어난 모델들
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {members.map(member => (
              <div
                key={member.id}
                className="group relative overflow-hidden rounded-2xl border border-cyan-500/30 hover:border-cyan-500 transition"
              >
                {/* Member Image */}
                <div className={`aspect-[3/4] bg-gray-800 overflow-hidden relative ${member.name === 'aja' ? 'p-2' : ''}`}>
                  <img
                    src={member.image}
                    alt={member.name}
                    className={`w-full h-full ${member.name === 'aja' ? 'object-contain' : 'object-cover'} group-hover:scale-110 transition duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 group-hover:to-black/90 transition" />
                </div>

                {/* Member Info Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-center">
                  <h3 className="text-4xl font-black text-cyan-400 mb-2 group-hover:text-cyan-300 transition">
                    {member.name.toUpperCase()}
                  </h3>
                  <p className="text-cyan-300/80 text-sm font-semibold mb-3 tracking-widest">
                    {member.role}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition duration-300">
                    {member.description}
                  </p>
                </div>

                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-4 text-center">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              컨택트
            </span>
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg">
            CSL과 협력하거나 더 알고 싶으신가요?
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-gray-900/50 border border-cyan-500/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            {/* Name Input */}
            <div>
              <label className="block text-sm font-semibold text-cyan-400 mb-3">
                이름
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="당신의 이름"
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                required
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-cyan-400 mb-3">
                이메일
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="이메일 주소"
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition"
                required
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label className="block text-sm font-semibold text-cyan-400 mb-3">
                메시지
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="전하고 싶은 메시지를 입력하세요"
                rows={5}
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none transition resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105"
            >
              메시지 전송
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-500/30 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 <span className="text-cyan-400 font-bold">CSL</span> - Cosplay Studio
            Legend. All rights reserved.
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <a href="#" className="text-cyan-400 hover:text-cyan-300 transition">
              Instagram
            </a>
            <a href="#" className="text-cyan-400 hover:text-cyan-300 transition">
              Twitter
            </a>
            <a href="#" className="text-cyan-400 hover:text-cyan-300 transition">
              Discord
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CslHomepage;
