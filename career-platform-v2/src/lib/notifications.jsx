import React, { createContext, useContext, useState } from "react";

const NotificationsContext = createContext();

export function NotificationsProvider({ children }) {
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cp_notifications")) || [];
    } catch {
      return [];
    }
  });

  const addNotification = (title, message) => {
    const newNote = {
      id: Date.now(),
      title,
      message,
      time: new Date().toISOString(),
      read: false,
    };

    const updated = [newNote, ...messages];

    setMessages(updated);
    localStorage.setItem("cp_notifications", JSON.stringify(updated));
  };

  const markAsRead = (id) => {
    const updated = messages.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );

    setMessages(updated);
    localStorage.setItem("cp_notifications", JSON.stringify(updated));
  };

  const clearAll = () => {
    setMessages([]);
    localStorage.setItem("cp_notifications", "[]");
  };

  return (
    <NotificationsContext.Provider
      value={{ messages, addNotification, markAsRead, clearAll }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export const useNotifications = () => useContext(NotificationsContext);
