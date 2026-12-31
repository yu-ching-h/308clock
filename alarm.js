/**
 * 鬧鐘設定檔（alarm.js）
 * 修改後存檔並重新整理網頁，鬧鐘清單會自動同步更新。
 *
 * 欄位說明：
 * - time:    時間（24小時制，格式 "HH:MM"）
 * - days:    重複星期（0=日, 1=一, 2=二, 3=三, 4=四, 5=五, 6=六）
 * - label:   備註
 * - enabled: 是否啟用（true=開, false=關）
 */
window.DEFAULT_ALARMS = [
  { time: '08:50', days: [5], label: '休息改卷', enabled: true },
  { time: '09:10', days: [2, 4], label: '體育課', enabled: true },
  { time: '09:20', days: [1, 3], label: '休息改卷', enabled: true },
  { time: '09:20', days: [5], label: '自習', enabled: true },
  { time: '09:50', days: [1, 3], label: '自習', enabled: true },
  { time: '10:10', days: [2, 4], label: '自習', enabled: true },
  { time: '12:00', days: [1, 2, 3, 4, 5], label: '午餐', enabled: true },
  { time: '13:00', days: [1], label: '國寫', enabled: true },
  { time: '13:00', days: [2, 3, 4, 5], label: '英文', enabled: true },
  { time: '14:20', days: [1], label: '休息', enabled: true },
  { time: '14:35', days: [1], label: '國綜', enabled: true },
  { time: '14:40', days: [2, 3, 4, 5], label: '打掃改卷', enabled: true },
  { time: '15:10', days: [2, 3, 4, 5], label: '自習', enabled: true },
  { time: '15:55', days: [1], label: '休息改卷', enabled: true },
  { time: '16:15', days: [1], label: '自習', enabled: true }
];
