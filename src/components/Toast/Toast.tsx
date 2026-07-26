import { useCallback, useEffect, useRef, useState } from "react";
import "./toast.css";

type ToastTypes = {
  type?: string;
  heading?: string;
  subHeading?: string;
  duration?: number;
};

type ToasterList = (ToastTypes & { id: string })[];

const TOAST_EVENT = "toast-event";

export const Toaster = () => {
  const [notifications, setNotifications] = useState<ToasterList>([]);
  const timerRef = useRef<Record<string, number>>({});

  useEffect(() => {
    addEventListener(TOAST_EVENT, showNotification);

    return () => {
      removeEventListener(TOAST_EVENT, showNotification);
    };
  }, []);

  const showNotification = (event: CustomEventInit) => {
    const notification = {
      id: Date.now().toString(),
      duration: 3000,
      ...event.detail,
    };

    setNotifications((prev) => {
      const queue = [...prev];
      queue.push(notification);
      return queue;
    });

    //close
    const timerId = setTimeout(() => {
      onClose(notification.id);
    }, notification.duration);
    timerRef.current[notification.id] = timerId;
  };

  const onClose = useCallback((id: string) => {
    const timerId = timerRef.current[id];
    if (timerId) {
      clearTimeout(timerId);
      delete timerRef.current[id];
    }

    setNotifications((prev) => {
      const newList = prev.filter((notification) => notification.id !== id);
      return newList;
    });
  }, []);

  return (
    <>
      <div className="toast-container">
        {notifications.map((notification) => {
          return (
            <Toast
              key={notification.id}
              notification={notification}
              onClose={onClose}
            />
          );
        })}
      </div>
    </>
  );
};

type ToastProps = {
  notification?: ToastTypes & { id: string };
  onClose: (id: string) => void;
};

const Toast = ({ notification, onClose }: ToastProps) => {
  if (!notification) return;

  const getTypeClass = (type: string | undefined) => {
    switch (type) {
      case "SUCCESS":
        return "success";

      case "ERROR":
        return "error";
      case "INFO":
        return "info";
      case "WARNING":
        return "warning";
      default:
        return type;
    }
  };

  let typeClass = getTypeClass(notification.type);

  return (
    <div
      className={`toaster ${typeClass}`}
      onClick={() => onClose(notification.id)}
    >
      <p>{notification?.heading}</p>
      <p>{notification?.subHeading}</p>
      <span className="close-icon">X</span>
    </div>
  );
};

export const showNotification = (state: ToastTypes) => {
  const ToastEvent = new CustomEvent(TOAST_EVENT, {
    detail: state,
  });
  dispatchEvent(ToastEvent);
};
