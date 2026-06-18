// hooks/useLocalStorage.js
// Custom hook dùng để lưu trữ dữ liệu ngay cả khi tải lại trang, kết hợp với useState
// useLocalStorage
// │
// ├─ localStorage có dữ liệu?
// │
// ├─ Có
// │   └─ JSON.parse()
// │
// └─ Không
//     └─ initialValue

import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.warn(`Không đọc được localStorage cho key "${key}":`, error);
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Không lưu được localStorage cho key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
