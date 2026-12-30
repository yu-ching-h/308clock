/**
 * 鬧鐘設定檔
 * 修改後存檔並重新整理網頁，鬧鐘清單會自動同步更新。
 *
 * 欄位說明：
 * - time:    時間（24小時制，格式 "HH:MM"）
 * - days:    重複星期（0=日, 1=一, 2=二, 3=三, 4=四, 5=五, 6=六）
 * - label:   備註（選填，可留空 ""）
 * - enabled: 是否啟用（true=開, false=關）
 */
window.DEFAULT_ALARMS = [
  { time: '09:00', days: [5], label: '', enabled: true },
  { time: '09:10', days: [2, 4], label: '', enabled: true },
  { time: '09:20', days: [1, 3], label: '', enabled: true },
  { time: '09:30', days: [5], label: '', enabled: true },
  { time: '09:40', days: [2, 4], label: '', enabled: true },
  { time: '09:50', days: [1, 3], label: '', enabled: true },
  { time: '12:00', days: [1, 2, 3, 4, 5], label: '', enabled: true },
  { time: '13:00', days: [1, 2, 3, 4, 5], label: '', enabled: true },
  { time: '14:20', days: [1], label: '', enabled: true },
  { time: '14:35', days: [1], label: '', enabled: true },
  { time: '14:40', days: [2, 3, 4, 5], label: '', enabled: true },
  { time: '16:05', days: [1], label: '', enabled: true },
  { time: '16:25', days: [1], label: '', enabled: true },
  { time: '17:00', days: [1, 2, 3, 4, 5], label: '', enabled: true }, 
  { time: '20:50', days: [1, 2, 3, 4, 5], label: '', enabled: true }
];
