"use client";

import { createContext, useContext, useState } from "react";

// type đơn giản
type CountContextType = {
  count: number;
  setCount: (value: number) => void;
};

// tạo context
const CountContext = createContext<CountContextType | null>(null);

// Provider
export function CountProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(1);

  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

// Hook dùng cho gọn (không bắt buộc nhưng chuẩn)
export function useCount() {
  const context = useContext(CountContext);
  if (!context) {
    throw new Error("useCount must be used inside CountProvider");
  }
  return context;
}
