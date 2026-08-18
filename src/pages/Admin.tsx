import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, getDocs, updateDoc, doc, orderBy, getDoc } from 'firebase/firestore';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Button } from '../components/Button';

interface Booking {
  id: string;
  userId: string;
  userName?: string; // Fetched separately
  date: string;
  time: string;
  serviceType: string;
  status: string;
  createdAt: number;
}

const STATUS_MAP: Record<string, string> = {
  pending: '예약 예정',
  confirmed: '예약 확정',
  completed: '방문 완료',
  cancelled: '취소',
};

const SERVICE_MAP: Record<string, string> = {
  general: '일반청소',
  regular: '정기청소',
  intensive: '집중청소',
  move_in: '입주청소',
};

export function AdminPage() {
  const { profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  if (profile?.role !== 'admin') {
    return <Navigate to="/" />;
  }

  useEffect(() => {
    fetchAllBookings();
  }, []);

  const fetchAllBookings = async () => {
    try {
      const q = query(collection(db, 'bookings'), orderBy('date', 'desc'), orderBy('time', 'asc'));
      const snapshot = await getDocs(q);
      
      const bookingsData = await Promise.all(snapshot.docs.map(async (bookingDoc) => {
        const data = bookingDoc.data();
        let userName = 'Unknown';
        try {
          const userDoc = await getDoc(doc(db, 'users', data.userId));
          if (userDoc.exists()) userName = userDoc.data().name;
        } catch (e) {}
        
        return { id: bookingDoc.id, ...data, userName } as Booking;
      }));
      
      setBookings(bookingsData);
    } catch (error) {
      console.error('Failed to fetch all bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: newStatus
      });
      fetchAllBookings();
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('상태 변경 중 오류가 발생했습니다.');
    }
  };

  // Stats
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayBookings = bookings.filter(b => b.date === todayStr).length;
  
  // Weekly Calendar Generation
  const startDate = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Monday
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startDate, i));

  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const selectedDateBookings = bookings.filter(b => b.date === selectedDateStr);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex justify-between items-end border-b border-gray-200 pb-5">
          <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>
          <div className="text-sm text-gray-500">모든 예약 및 일정 관리</div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
            <span className="text-gray-500 text-sm font-medium mb-2">오늘의 예약</span>
            <span className="text-4xl font-bold text-blue-600">{todayBookings}건</span>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
            <span className="text-gray-500 text-sm font-medium mb-2">총 예약 (대기/확정)</span>
            <span className="text-4xl font-bold text-gray-900">
              {bookings.filter(b => ['pending', 'confirmed'].includes(b.status)).length}건
            </span>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
            <span className="text-gray-500 text-sm font-medium mb-2">신규 예약 (대기)</span>
            <span className="text-4xl font-bold text-yellow-600">
              {bookings.filter(b => b.status === 'pending').length}건
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">{format(startDate, 'yyyy년 M월')} 예약 현황</h2>
              <div className="flex justify-between mb-4">
                <Button variant="outline" size="sm" onClick={() => setSelectedDate(addDays(selectedDate, -7))}>이전 주</Button>
                <Button variant="outline" size="sm" onClick={() => setSelectedDate(addDays(selectedDate, 7))}>다음 주</Button>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['월', '화', '수', '목', '금', '토', '일'].map(day => (
                  <div key={day} className="text-xs font-medium text-gray-500">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map(day => {
                  const dayStr = format(day, 'yyyy-MM-dd');
                  const count = bookings.filter(b => b.date === dayStr && b.status !== 'cancelled').length;
                  const isSelected = isSameDay(day, selectedDate);
                  
                  return (
                    <button
                      key={dayStr}
                      onClick={() => setSelectedDate(day)}
                      className={`flex flex-col items-center p-2 rounded-lg border transition-colors ${
                        isSelected ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-gray-100 hover:bg-gray-50'
                      }`}
                    >
                      <span className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-gray-900'}`}>
                        {format(day, 'd')}
                      </span>
                      {count > 0 && (
                        <span className="mt-1 text-[10px] font-bold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full">
                          예약 {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Date List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-lg font-bold text-gray-900">{format(selectedDate, 'M월 d일')} 예약 캘린더</h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-white">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">시간</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">고객</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">서비스</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">상태</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">관리</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {loading ? (
                      <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">로딩 중...</td></tr>
                    ) : selectedDateBookings.length === 0 ? (
                      <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">해당 날짜에 예약이 없습니다.</td></tr>
                    ) : (
                      selectedDateBookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {booking.time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {booking.userName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {SERVICE_MAP[booking.serviceType]}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                              ${booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : ''}
                              ${booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' : ''}
                              ${booking.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                              ${booking.status === 'cancelled' ? 'bg-gray-100 text-gray-800' : ''}
                            `}>
                              {STATUS_MAP[booking.status]}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <select 
                              className="text-sm border border-gray-300 rounded-md p-1 bg-white focus:ring-blue-500 focus:border-blue-500"
                              value={booking.status}
                              onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                            >
                              <option value="pending">예약 (대기)</option>
                              <option value="confirmed">확정</option>
                              <option value="completed">방문 완료</option>
                              <option value="cancelled">취소</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
