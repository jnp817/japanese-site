"use client"
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Users, DollarSign } from 'lucide-react';

export default function ReservationSystem() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [step, setStep] = useState(1); // 1: 日付選択, 2: 時間選択, 3: 確認

  // デモ用の予約データ
  const reservations = {
    '2024-12-25': { available: 2, price: 15000, timeSlots: { '09:00': 1, '14:00': 0, '16:00': 1 } },
    '2024-12-26': { available: 5, price: 12000, timeSlots: { '09:00': 2, '14:00': 2, '16:00': 1 } },
    '2024-12-27': { available: 0, price: 12000, timeSlots: { '09:00': 0, '14:00': 0, '16:00': 0 } },
    '2024-12-28': { available: 3, price: 18000, timeSlots: { '09:00': 1, '14:00': 1, '16:00': 1 } },
  };

  // 時間枠のマスタ
  const timeSlots = ['09:00', '11:00', '14:00', '16:00', '18:00'];

  // カレンダーの日付を生成
  const generateCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();

    const days = [];
    
    // 前月の空白
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // 当月の日付
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  // 日付フォーマット
  const formatDate = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // 日付が選択範囲内かチェック
  const isInRange = (date) => {
    if (!selectedStartDate || !date) return false;
    if (!selectedEndDate) return formatDate(date) === formatDate(selectedStartDate);
    return date >= selectedStartDate && date <= selectedEndDate;
  };

  // 日付が過去かチェック
  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  // 日付クリック処理
  const handleDateClick = (date) => {
    if (isPastDate(date)) return;

    if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
      // 新規選択
      setSelectedStartDate(date);
      setSelectedEndDate(null);
    } else {
      // 終了日選択
      if (date >= selectedStartDate) {
        setSelectedEndDate(date);
      } else {
        setSelectedStartDate(date);
        setSelectedEndDate(null);
      }
    }
  };

  // 月の移動
  const changeMonth = (delta) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1));
  };

  // 予約確定
  const confirmReservation = () => {
    alert(`予約が完了しました！\n期間: ${formatDate(selectedStartDate)} 〜 ${formatDate(selectedEndDate)}\n時間: ${selectedTimeSlot}`);
    // リセット
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setSelectedTimeSlot(null);
    setStep(1);
  };

  // 期間内の合計金額計算
  const calculateTotalPrice = () => {
    if (!selectedStartDate || !selectedEndDate) return 0;
    let total = 0;
    let currentDay = new Date(selectedStartDate);
    
    while (currentDay <= selectedEndDate) {
      const dateKey = formatDate(currentDay);
      if (reservations[dateKey]) {
        total += reservations[dateKey].price;
      }
      currentDay.setDate(currentDay.getDate() + 1);
    }
    
    return total;
  };

  const days = generateCalendar();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">予約システム</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* カレンダー部分 */}
          <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-6">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => changeMonth(-1)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <ChevronLeft size={24} />
              </button>
              
              <h2 className="text-xl font-bold">
                {currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月
              </h2>
              
              <button
                onClick={() => changeMonth(1)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* 曜日ヘッダー */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className={`text-center font-semibold text-sm py-2 ${
                    index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-600'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* 日付グリッド */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((date, index) => {
                if (!date) {
                  return <div key={index} className="aspect-square" />;
                }

                const dateKey = formatDate(date);
                const reservation = reservations[dateKey];
                const isSelected = isInRange(date);
                const isPast = isPastDate(date);
                const isStart = selectedStartDate && formatDate(date) === formatDate(selectedStartDate);
                const isEnd = selectedEndDate && formatDate(date) === formatDate(selectedEndDate);

                return (
                  <button
                    key={index}
                    onClick={() => handleDateClick(date)}
                    disabled={isPast}
                    className={`aspect-square p-2 rounded-lg border-2 transition relative ${
                      isPast
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : isStart || isEnd
                        ? 'bg-blue-500 text-white border-blue-600'
                        : isSelected
                        ? 'bg-blue-100 border-blue-300'
                        : reservation?.available === 0
                        ? 'bg-red-50 border-red-200 text-red-400'
                        : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{date.getDate()}</div>
                    
                    {reservation && !isPast && (
                      <div className="text-xs mt-1">
                        <div className={`${reservation.available === 0 ? 'text-red-500' : 'text-green-600'}`}>
                          残{reservation.available}
                        </div>
                        <div className="text-gray-600">
                          ¥{reservation.price.toLocaleString()}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* 凡例 */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>選択中</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-50 border-2 border-red-200 rounded"></div>
                <span>満室</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-100 rounded"></div>
                <span>過去の日付</span>
              </div>
            </div>
          </div>

          {/* サイドバー - 予約情報 */}
          <div className="space-y-4">
            {/* 選択中の期間 */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Calendar size={20} />
                選択中の期間
              </h3>
              
              {selectedStartDate ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-600">チェックイン</div>
                    <div className="font-semibold text-lg">
                      {selectedStartDate.getMonth() + 1}月{selectedStartDate.getDate()}日
                    </div>
                  </div>
                  
                  {selectedEndDate && (
                    <>
                      <div>
                        <div className="text-sm text-gray-600">チェックアウト</div>
                        <div className="font-semibold text-lg">
                          {selectedEndDate.getMonth() + 1}月{selectedEndDate.getDate()}日
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="text-sm text-gray-600">宿泊日数</div>
                        <div className="font-semibold text-lg">
                          {Math.ceil((selectedEndDate - selectedStartDate) / (1000 * 60 * 60 * 24))}泊
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="text-sm text-gray-600">合計金額</div>
                        <div className="font-bold text-2xl text-blue-600">
                          ¥{calculateTotalPrice().toLocaleString()}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  カレンダーから期間を選択してください
                </p>
              )}
            </div>

            {/* 時間選択 */}
            {selectedStartDate && selectedEndDate && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Clock size={20} />
                  チェックイン時間
                </h3>
                
                <div className="space-y-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTimeSlot(time)}
                      className={`w-full p-3 rounded-lg border-2 transition text-left ${
                        selectedTimeSlot === time
                          ? 'bg-blue-500 text-white border-blue-600'
                          : 'bg-white border-gray-200 hover:border-blue-400'
                      }`}
                    >
                      <div className="font-semibold">{time}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 予約確定ボタン */}
            {selectedStartDate && selectedEndDate && selectedTimeSlot && (
              <button
                onClick={confirmReservation}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition shadow-lg"
              >
                予約を確定する
              </button>
            )}
          </div>
        </div>

        {/* 使い方の説明 */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3 text-blue-900">使い方</h3>
          <ol className="space-y-2 text-sm text-blue-800">
            <li>1. カレンダーから<strong>チェックイン日</strong>をクリック</li>
            <li>2. 続けて<strong>チェックアウト日</strong>をクリック（期間が選択されます）</li>
            <li>3. サイドバーから<strong>チェックイン時間</strong>を選択</li>
            <li>4. 「予約を確定する」ボタンをクリック</li>
          </ol>
        </div>
      </div>
    </div>
  );
}