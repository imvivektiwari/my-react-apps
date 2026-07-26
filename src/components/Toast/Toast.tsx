import { useEffect, useState } from "react";
import "./toast.css";

type ToastTypes = {
  type?: string;
  heading?: string;
  subHeading?: string;
};

const TOAST_EVENT = "toast-event";

export const Toaster = () => {
  const [state, setState] = useState<ToastTypes>({});
  const [show, setShow] = useState<boolean>(false);

  useEffect(() => {
    addEventListener(TOAST_EVENT, showNotification);

    return () => {
      removeEventListener(TOAST_EVENT, showNotification);
    };
  }, []);

  useEffect(() => {
    if (!show) return;
    const timerId = setTimeout(() => {
      setShow(false);
    }, 3000);

    return () => clearTimeout(timerId);
  }, [show]);

  const showNotification = (event: CustomEventInit) => {
    setShow(true);
    setState(event.detail as ToastTypes);
  };

  return <Toast show={show} state={state} />;
};

type ToastProps = {
  show?: boolean;
  state: ToastTypes;
};

const Toast = ({ show = false, state = {} }: ToastProps) => {
  const getTypeClass = (type: string | undefined) => {
    switch (type) {
      case "SUCCESS":
        return "success";

      case "ERROR":
        return "error";

      default:
        return type;
    }
  };

  let typeClass = getTypeClass(state.type);

  return (
    <div className={`toaster ${typeClass} ${show ? "show" : ""}`}>
      <p>{state?.heading}</p>
      <p>{state?.subHeading}</p>
    </div>
  );
};

export const showNotification = (state: ToastTypes) => {
  const ToastEvent = new CustomEvent(TOAST_EVENT, {
    detail: state,
  });
  dispatchEvent(ToastEvent);
};
