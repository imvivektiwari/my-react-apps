import { showNotification } from "./components/Toast/Toast";

function App() {
  const handleSuccessClick = () => {
    showNotification({
      type: "success",
      heading: "Success",
      subHeading: "Deleted sucessfully",
    });
  };

  const handleErrorClick = () => {
    showNotification({
      type: "error",
      heading: "Server Error",
      subHeading: "The selected record cannot be deleted",
    });
  };

  return (
    <div>
      Hello World
      <button onClick={handleSuccessClick}>Success</button>
      <button onClick={handleErrorClick}>Error</button>
    </div>
  );
}

export default App;
