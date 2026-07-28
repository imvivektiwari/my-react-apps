import Usage from "./components/AutoComplete/Usage";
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
      <Usage />
    </div>
  );
}

export default App;
