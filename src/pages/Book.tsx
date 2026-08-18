import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, setDoc, doc } from 'firebase/firestore';
import { format, addDays } from 'date-fns';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { cn } from '../lib/utils';
import { Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';

const TIME_SLOTS = ['10:00', '13:00', '15:00', '18:00'];
const SERVICES = [
  { id: 'general', label: '일반 가정청소' },
  { id: 'regular', label: '정기 방문청소' },
  { id: 'intensive', label: '집중 청소' },
  { id: 'move_in', label: '입주·이사 청소' },
];

export function BookPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [serviceType, setServiceType] = useState<string>('');
  const [homeInfo, setHomeInfo] = useState({
    type: 'apartment',
    size: '',
    rooms: 1,
    baths: 1,
    requests: ''
  });
  
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Generate next 14 days for selection
  const availableDates = Array.from({ length: 14 }).map((_, i) => {
    const d = addDays(new Date(), i + 1);
    return format(d, 'yyyy-MM-dd');
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (date) {
      fetchBookedSlots(date);
      setTime(''); // reset time when date changes
    }
  }, [date]);

  const fetchBookedSlots = async (selectedDate: string) => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'bookings'),
        where('date', '==', selectedDate),
        where('status', 'in', ['pending', 'confirmed'])
      );
      const snapshot = await getDocs(q);
      const slots = snapshot.docs.map(doc => doc.data().time);
      setBookedSlots(slots);
    } catch (error) {
      console.error('Failed to fetch booked slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async () => {
    if (!user) return;
    setSubmitting(true);
    try {
      const bookingId = Date.now().toString(); // simple ID generation
      await setDoc(doc(db, 'bookings', bookingId), {
        userId: user.uid,
        date,
        time,
        serviceType,
        homeInfo: {
          ...homeInfo,
          rooms: Number(homeInfo.rooms),
          baths: Number(homeInfo.baths)
        },
        status: 'pending',
        createdAt: Date.now()
      });
      setStep(5); // Success step
    } catch (error) {
      console.error('Failed to create booking:', error);
      alert('예약 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return null; // handled by useEffect

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-8 border-b border-gray-100 bg-blue-600 text-white text-center">
          <h2 className="text-2xl font-bold">내가 원하는 날, 원하는 시간에 예약하세요</h2>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-xl font-bold flex items-center"><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">1</span> 날짜 선택</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {availableDates.map(d => (
                  <button
                    key={d}
                    onClick={() => setDate(d)}
                    className={cn(
                      "p-3 text-center border rounded-xl transition-all duration-200",
                      date === d 
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-bold ring-1 ring-blue-600" 
                        : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                    )}
                  >
                    <div className="text-sm text-gray-500 mb-1">{format(new Date(d), 'EEE')}</div>
                    <div className="text-lg">{format(new Date(d), 'MM.dd')}</div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end mt-8">
                <Button disabled={!date} onClick={() => setStep(2)}>다음 단계</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-xl font-bold flex items-center"><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">2</span> 방문 시간 선택</h3>
              <p className="text-sm text-gray-500 mb-4">{date}의 예약 가능한 시간입니다.</p>
              
              {loading ? (
                <div className="text-center py-8 text-gray-500">시간표를 불러오는 중입니다...</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TIME_SLOTS.map(t => {
                    const isBooked = bookedSlots.includes(t);
                    return (
                      <button
                        key={t}
                        disabled={isBooked}
                        onClick={() => setTime(t)}
                        className={cn(
                          "p-4 flex items-center justify-between border rounded-xl transition-all",
                          isBooked 
                            ? "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed opacity-60" 
                            : time === t 
                              ? "border-blue-600 bg-blue-50 text-blue-700 font-bold ring-1 ring-blue-600" 
                              : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                        )}
                      >
                        <span className="flex items-center text-lg">
                          <CalendarIcon className="w-5 h-5 mr-3" />
                          {t.split(':')[0] < '12' ? '오전' : '오후'} {t}
                        </span>
                        {isBooked ? (
                          <span className="text-sm font-medium text-red-500">예약 마감</span>
                        ) : (
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
              
              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={() => setStep(1)}>이전</Button>
                <Button disabled={!time} onClick={() => setStep(3)}>다음 단계</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-xl font-bold flex items-center"><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">3</span> 청소 유형 선택</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setServiceType(s.id)}
                    className={cn(
                      "p-5 text-left border rounded-xl transition-all",
                      serviceType === s.id 
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-bold ring-1 ring-blue-600" 
                        : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                    )}
                  >
                    <span className="text-lg">{s.label}</span>
                  </button>
                ))}
              </div>
              
              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={() => setStep(2)}>이전</Button>
                <Button disabled={!serviceType} onClick={() => setStep(4)}>다음 단계</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-xl font-bold flex items-center"><span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">4</span> 집 정보 입력</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">주거 형태</label>
                  <select 
                    className="w-full rounded-md border border-gray-300 h-11 px-3 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    value={homeInfo.type}
                    onChange={(e) => setHomeInfo({...homeInfo, type: e.target.value})}
                  >
                    <option value="apartment">아파트</option>
                    <option value="villa">빌라/주택</option>
                    <option value="officetel">오피스텔</option>
                  </select>
                </div>
                <Input 
                  label="평수 (예: 24)" 
                  placeholder="숫자만 입력" 
                  value={homeInfo.size}
                  onChange={(e) => setHomeInfo({...homeInfo, size: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">방 개수</label>
                    <input 
                      type="number" 
                      min="1" 
                      className="w-full rounded-md border border-gray-300 h-11 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      value={homeInfo.rooms}
                      onChange={(e) => setHomeInfo({...homeInfo, rooms: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">욕실 개수</label>
                    <input 
                      type="number" 
                      min="1" 
                      className="w-full rounded-md border border-gray-300 h-11 px-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      value={homeInfo.baths}
                      onChange={(e) => setHomeInfo({...homeInfo, baths: Number(e.target.value)})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">특별히 청소가 필요한 곳 (선택)</label>
                  <textarea 
                    className="w-full rounded-md border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none h-24"
                    placeholder="예: 주방 후드 기름때 제거 부탁드립니다."
                    value={homeInfo.requests}
                    onChange={(e) => setHomeInfo({...homeInfo, requests: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                <Button variant="outline" onClick={() => setStep(3)}>이전</Button>
                <Button 
                  disabled={!homeInfo.size || submitting} 
                  onClick={handleBookingSubmit}
                  className="px-8 font-bold text-lg"
                >
                  {submitting ? '예약 처리 중...' : '예약 신청하기'}
                </Button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="text-center py-12 animate-in zoom-in-95 fade-in duration-300">
              <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">청소 예약 신청이 완료되었습니다.</h2>
              
              <div className="bg-gray-50 rounded-xl p-6 max-w-md mx-auto text-left mb-8 space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="w-24 text-gray-500">예약일</span>
                  <span className="font-medium">{date}</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="w-24 text-gray-500">방문시간</span>
                  <span className="font-medium">{time}</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="w-24 text-gray-500">서비스</span>
                  <span className="font-medium">{SERVICES.find(s => s.id === serviceType)?.label}</span>
                </div>
                <div className="flex pt-1">
                  <span className="text-sm text-gray-500">예약 내용을 확인한 후 최종 확정 안내를 보내드립니다.</span>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <Button onClick={() => navigate('/mypage')}>내 예약 확인하기</Button>
                <Button variant="outline" onClick={() => navigate('/')}>홈으로 가기</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
