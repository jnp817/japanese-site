'use client';

import { useState, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import jaLocale from '@fullcalendar/core/locales/ja';

export default function ReservationPage() {
  const calendarRef = useRef(null);
  const [events, setEvents] = useState([
    {
      id: '1',
      title: '予約済み',
      start: '2024-12-25T10:00:00',
      end: '2024-12-25T12:00:00',
      backgroundColor: '#9c3034', // 和風の朱色
      borderColor: '#9c3034',
    },
    {
      id: '2',
      title: '予約済み',
      start: '2024-12-26T14:00:00',
      end: '2024-12-26T17:00:00',
      backgroundColor: '#9c3034',
      borderColor: '#9c3034',
    },
  ]);

  /**
   * 日付クリック時の処理
   * 予約可能な時間枠を表示するモーダルを開くなど
   */
  const handleDateClick = (info) => {
    console.log('クリックされた日付:', info.dateStr);
    alert(`${info.dateStr}の予約画面を開く`);
  };

  /**
   * イベント（予約）クリック時の処理
   * 予約詳細を表示
   */
  const handleEventClick = (info) => {
    console.log('クリックされた予約:', info.event);
    alert(`予約ID: ${info.event.id}\n${info.event.title}`);
  };

  /**
   * 日付範囲選択時の処理
   * ドラッグで期間を選択した場合
   */
  const handleSelect = (info) => {
    console.log('選択された期間:', info.startStr, '〜', info.endStr);
    const title = prompt('予約者名を入力してください:');
    
    if (title) {
      // 新しい予約を追加
      const newEvent = {
        id: String(events.length + 1),
        title: title,
        start: info.startStr,
        end: info.endStr,
        backgroundColor: '#9c3034',
        borderColor: '#9c3034',
      };
      setEvents([...events, newEvent]);
    }
    
    // 選択状態をクリア
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.unselect();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#9c3034' }}>
            京都前撮り予約システム
          </h1>
          <p className="text-gray-600">花嫁和婚 - 予約カレンダー</p>
        </div>

        {/* カレンダー */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <FullCalendar
            ref={calendarRef}
            
            // プラグイン設定
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            
            // 初期表示設定
            initialView="dayGridMonth" // 月表示で開始
            
            // 日本語化
            locale={jaLocale}
            
            // ヘッダー設定
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            
            // ボタンのテキスト
            buttonText={{
              today: '今日',
              month: '月',
              week: '週',
              day: '日',
            }}
            
            // 時間表示設定
            slotMinTime="09:00:00" // 開始時間
            slotMaxTime="19:00:00" // 終了時間
            slotDuration="01:00:00" // 1時間刻み
            
            // 週の開始日（日曜始まり）
            firstDay={0}
            
            // 営業時間の設定
            businessHours={{
              daysOfWeek: [0, 1, 2, 3, 4, 5, 6], // 全曜日営業
              startTime: '09:00',
              endTime: '18:00',
            }}
            
            // イベント（予約）データ
            events={events}
            
            // インタラクション設定
            selectable={true} // ドラッグで選択可能
            selectMirror={true} // 選択中のプレビュー表示
            editable={false} // ドラッグ&ドロップ無効（予約変更を防ぐ）
            
            // イベントハンドラー
            dateClick={handleDateClick}
            eventClick={handleEventClick}
            select={handleSelect}
            
            // 高さの設定
            height="auto"
            
            // 土日の背景色を変える
            dayCellClassNames={(arg) => {
              if (arg.date.getDay() === 0) return 'sunday'; // 日曜
              if (arg.date.getDay() === 6) return 'saturday'; // 土曜
              return '';
            }}
          />
        </div>

        {/* 凡例 */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h3 className="font-bold mb-4">使い方</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>📅 <strong>日付をクリック</strong> - その日の予約可能時間を確認</li>
            <li>🖱️ <strong>ドラッグで期間選択</strong> - 複数日の予約も可能</li>
            <li>📝 <strong>予約をクリック</strong> - 予約詳細を表示</li>
            <li>🔄 <strong>表示切替</strong> - 月/週/日表示を切り替え可能</li>
          </ul>
        </div>
      </div>

      {/* カスタムCSS */}
      <style jsx global>{`
        /* 和風カラーテーマ */
        .fc {
          font-family: 'Noto Sans JP', sans-serif;
        }
        
        /* ヘッダーのスタイル */
        .fc .fc-toolbar-title {
          color: #9c3034;
          font-weight: bold;
        }
        
        /* ボタンのスタイル */
        .fc .fc-button-primary {
          background-color: #9c3034 !important;
          border-color: #9c3034 !important;
        }
        
        .fc .fc-button-primary:hover {
          background-color: #7a2529 !important;
        }
        
        .fc .fc-button-active {
          background-color: #7a2529 !important;
        }
        
        /* 今日の日付 */
        .fc .fc-day-today {
          background-color: #fff8f0 !important;
        }
        
        /* 日曜日 */
        .fc .sunday {
          background-color: #fff5f5;
        }
        
        /* 土曜日 */
        .fc .saturday {
          background-color: #f0f9ff;
        }
        
        /* イベントのスタイル */
        .fc-event {
          border-radius: 4px;
          padding: 2px 4px;
        }
        
        /* 選択中のエリア */
        .fc-highlight {
          background-color: #fecaca !important;
          opacity: 0.3;
        }
      `}</style>
    </div>
  );
}