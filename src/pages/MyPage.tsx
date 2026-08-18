import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, orderBy, updateDoc, doc } from 'firebase/firestore';
import { Button } from '../components/Button';
import { format } from 'date-fns';

interface Booking {
  id: string;
  date: string;
  time: string;
  serviceType: string;
  status: string;
  createdAt: number;
}

const STATUS_MAP: Record<string, { label: string, color: string }> = {
  pending: { label: '예약 예정 (대기)', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: '예약 확정', color: 'bg-blue-100 text-blue-800' },
  completed: { label: '방문 완료', color: 'bg-green-100 text-green-800' },
  cancelled: { label: '취소된 예약', color: 'bg-gray-100 text-gray-800' },
};

const SERVICE_MAP: Record<string, string> = {
  general: '일반 가정청소',
  regular: '정기 방문청소',
  intensive: '집중 청소',
  move_in: '입주·이사 청소',
};

export function MyPage() {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    if (!window.confirm('예약을 취소하시겠습니까?')) return;
    try {
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: 'cancelled'
      });
      fetchBookings();
    } catch (error) {
      console.error('Failed to cancel booking:', error);
      alert('예약 취소 중 오류가 발생했습니다.');
    }
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <h1 className="text-3xl font-bold text-gray-900">마이페이지</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Info */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">내 정보</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500 block mb-1">이름</span>
                  <span className="font-medium text-gray-900">{profile.name}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">이메일</span>
                  <span className="font-medium text-gray-900">{profile.email}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bookings */}
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">내 예약 내역</h2>
              
              {loading ? (
                <div className="text-center py-8 text-gray-500">예약 내역을 불러오는 중입니다...</div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-gray-500 mb-4">예약 내역이 없습니다.</p>
                  <Button variant="outline" onClick={() => window.location.href='/book'}>예약하기</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_MAP[booking.status].color}`}>
                            {STATUS_MAP[booking.status].label}
                          </span>
                          <span className="text-sm text-gray-500">
                            신청일: {format(new Date(booking.createdAt), 'yyyy.MM.dd')}
                          </span>
                        </div>
                        {booking.status === 'pending' && (
                          <Button variant="danger" size="sm" onClick={() => handleCancel(booking.id)}>예약 취소</Button>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500 block mb-1">방문 일정</span>
                          <span className="font-medium text-lg">{booking.date} {booking.time}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block mb-1">서비스 유형</span>
                          <span className="font-medium text-gray-900">{SERVICE_MAP[booking.serviceType]}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
