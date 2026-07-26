import { showNotification } from "./components/Toast/Toast";

function App() {
  const handleClick = (type: string, heading: string, message: string) => {
    showNotification({
      type: type,
      heading: heading,
      subHeading: message,
    });
  };

  return (
    <div>
      <button
        onClick={() =>
          handleClick("success", "Success", "Successfully deleted")
        }
      >
        Success
      </button>
      <button onClick={() => handleClick("error", "Error", "Server error")}>
        Error
      </button>
      <button onClick={() => handleClick("info", "Info", "This is Info toast")}>
        Info
      </button>
      <button
        onClick={() => handleClick("warning", "Warning", "This is warning")}
      >
        Warning
      </button>
    </div>
  );
}

export default App;
