import React, { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { SprayCan as Spray, Wind, Droplets, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      navigate('/book');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="flex flex-col font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] lg:h-[80vh] overflow-hidden bg-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop" 
          alt="Cleaning Professional" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Bubble SVG bottom divider */}
        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-none z-10 text-white">
          <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-24 lg:h-32 fill-current drop-shadow-sm">
             <circle cx="5" cy="20" r="15" />
             <circle cx="15" cy="25" r="18" />
             <circle cx="28" cy="18" r="12" />
             <circle cx="45" cy="22" r="18" />
             <circle cx="60" cy="20" r="14" />
             <circle cx="75" cy="26" r="20" />
             <circle cx="90" cy="18" r="14" />
             <circle cx="100" cy="22" r="15" />
             <rect x="0" y="20" width="100" height="20" />
          </svg>
        </div>
      </section>

      {/* Welcome Section */}
      <section id="about" className="relative bg-white pt-16 pb-24 z-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-gray-800">
            CleanDay<span className="text-teal-600">에 오신 것을 환영합니다</span>
          </h2>
          <p className="text-gray-600 mb-4 font-medium">
            CleanDay는 오랜 경험과 노하우를 바탕으로 고객님께 완벽한 청결을 선사하는 청소 전문 업체입니다.
          </p>
          <p className="text-gray-600 mb-4 font-medium">
            바쁜 일상에 지친 고객님을 대신하여 우리 집처럼 꼼꼼하고 정성스럽게 관리해 드립니다.
          </p>
        </div>
      </section>

      {/* About Us (Detailed) */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1200&auto=format&fit=crop" 
                  alt="Professional Team" 
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-teal-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-extrabold mb-1">8+</p>
                <p className="text-sm font-medium opacity-90">년의 전문 노하우</p>
              </div>
            </div>
            <div>
              <h4 className="text-teal-600 font-bold tracking-wider uppercase mb-3 text-sm">회사 소개</h4>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
                가족의 마음으로<br/>공간을 가꿉니다.
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                CleanDay는 8년 이상의 현장 경험을 가진 부부가 직접 운영하는 가족 기업입니다. 불필요한 중간 마진이나 하청 없이 전문가가 직접 고객님과 소통하고 방문하여 작업을 진행합니다.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                그렇기 때문에 더욱 합리적인 가격에 책임감 있고 꼼꼼한 서비스를 제공할 수 있습니다. 작은 오염 하나도 놓치지 않는 세심함으로 고객님의 공간을 가장 쾌적하게 만들어 드리겠습니다.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span className="font-bold text-gray-800">합리적인 비용</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  </div>
                  <span className="font-bold text-gray-800">전문가 직접 방문</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services (Detailed Grid) */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h4 className="text-teal-600 font-bold tracking-wider uppercase mb-3 text-sm">제공 서비스</h4>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              맞춤형 프리미엄 청소
            </h3>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              고객님의 생활 패턴과 공간의 특성에 맞춘 다양한 전문 청소 서비스를 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
              <img src="https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?q=80&w=800&auto=format&fit=crop" alt="정기 가정 청소" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <h4 className="text-xl font-bold text-gray-900 mb-3">정기 가정 청소</h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  매주 또는 격주로 방문하여 거실, 주방, 욕실 등 집안 전체의 청결을 유지해 드립니다. 바쁜 일상 속에서 청소 걱정 없이 온전한 휴식을 누리세요.
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop" alt="입주 및 이사 청소" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <h4 className="text-xl font-bold text-gray-900 mb-3">입주 및 이사 청소</h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  짐이 들어오기 전, 묵은 먼지와 공사 분진, 보이지 않는 오염까지 완벽하게 제거합니다. 새집증후군 걱정 없는 쾌적하고 산뜻한 시작을 도와드립니다.
                </p>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
              <img src="https://images.unsplash.com/photo-1584820927498-cafe5c152a00?q=80&w=800&auto=format&fit=crop" alt="부분 집중 청소" className="w-full h-56 object-cover" />
              <div className="p-8 text-center">
                <h4 className="text-xl font-bold text-gray-900 mb-3">부분 집중 청소</h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  찌든 때가 가득한 주방 후드, 곰팡이가 피기 쉬운 욕실 등 평소 관리하기 힘든 특정 구역만을 타겟으로 하여 전문 장비와 세제로 집중 케어합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews (Detailed) */}
      <section id="reviews" className="py-24 bg-teal-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h4 className="text-teal-300 font-bold tracking-wider uppercase mb-3 text-sm">고객 후기</h4>
            <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
              직접 경험하신 고객님들의 이야기
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-teal-900/50 p-8 rounded-3xl border border-teal-700 backdrop-blur-sm relative">
              <div className="text-yellow-400 flex space-x-1 mb-6">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-teal-50 text-lg leading-relaxed italic mb-8">
                "맞벌이 부부라 주말마다 청소하는 게 큰 스트레스였는데, 정기 청소를 맡긴 후로 삶의 질이 달라졌어요. 항상 친절하시고 저희가 놓치는 구석구석까지 깨끗하게 해주셔서 진심으로 감사합니다."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center font-bold text-xl">김</div>
                <div>
                  <p className="font-bold">김지은 고객님</p>
                  <p className="text-teal-300 text-sm">정기 방문 청소 이용</p>
                </div>
              </div>
            </div>

            <div className="bg-teal-900/50 p-8 rounded-3xl border border-teal-700 backdrop-blur-sm relative">
              <div className="text-yellow-400 flex space-x-1 mb-6">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-teal-50 text-lg leading-relaxed italic mb-8">
                "새 아파트 입주라 분진이 너무 많아 걱정했는데, 창틀부터 수납장 안쪽까지 손으로 쓱 훑어도 먼지 하나 안 묻어날 정도로 완벽하게 해주셨습니다. 주변 지인들에게도 적극 추천하고 있어요!"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center font-bold text-xl">박</div>
                <div>
                  <p className="font-bold">박현민 고객님</p>
                  <p className="text-teal-300 text-sm">입주 청소 이용</p>
                </div>
              </div>
            </div>

            <div className="bg-teal-900/50 p-8 rounded-3xl border border-teal-700 backdrop-blur-sm relative">
              <div className="text-yellow-400 flex space-x-1 mb-6">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <p className="text-teal-50 text-lg leading-relaxed italic mb-8">
                "부부가 직접 오셔서 해주신다고 해서 믿고 맡겼는데 역시 다릅니다. 책임감 있게 일해주시는 모습에 감동받았어요. 묵은 욕실 물때랑 주방 곰팡이도 새것처럼 지워주셨습니다."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center font-bold text-xl">이</div>
                <div>
                  <p className="font-bold">이수아 고객님</p>
                  <p className="text-teal-300 text-sm">부분 집중 청소 이용</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-24 lg:py-32 bg-gray-900 overflow-hidden">
        {/* Background image */}
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
          alt="Living Room" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left side abstract icons */}
            <div className="hidden lg:block relative h-full min-h-[400px]">
              {/* Big circle center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-[8px] border-[#104c82] flex items-center justify-center bg-transparent z-10">
                <Spray className="w-16 h-16 text-[#104c82]" />
              </div>
              {/* Other circles */}
              <div className="absolute top-1/4 left-1/4 w-24 h-24 rounded-full border-[4px] border-[#104c82] flex items-center justify-center bg-transparent">
                 <Wind className="w-10 h-10 text-[#104c82]" />
              </div>
              <div className="absolute bottom-1/4 left-1/3 w-20 h-20 rounded-full border-[4px] border-[#104c82] flex items-center justify-center bg-transparent">
                 <Droplets className="w-8 h-8 text-[#104c82]" />
              </div>
              <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-[#104c82] rounded-full"></div>
              <div className="absolute bottom-1/3 right-1/3 w-8 h-8 bg-[#104c82] rounded-full"></div>
            </div>

            {/* Right side contact form */}
            <div className="bg-transparent lg:pl-12">
              <h2 className="text-4xl font-bold text-white mb-8 text-center lg:text-left drop-shadow-md">예약 문의</h2>
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    type="text" 
                    placeholder="이름" 
                    className="w-full bg-white rounded-full px-6 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500 font-medium"
                    required
                  />
                  <input 
                    type="tel" 
                    placeholder="연락처" 
                    className="w-full bg-white rounded-full px-6 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500 font-medium"
                    required
                  />
                </div>
                <input 
                  type="email" 
                  placeholder="이메일" 
                  className="w-full bg-white rounded-full px-6 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500 font-medium"
                  required
                />
                <textarea 
                  placeholder="문의 내용 (청소가 필요한 공간, 희망 날짜 등)" 
                  rows={4}
                  className="w-full bg-white rounded-[2rem] px-6 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500 font-medium resize-none"
                  required
                ></textarea>
                
                <div className="flex justify-center lg:justify-start">
                  <button type="submit" className="border-2 border-white text-white hover:bg-white hover:text-[#104c82] px-10 py-3 rounded-full font-bold transition-colors flex items-center space-x-2 text-lg">
                    <span>문의하기</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
