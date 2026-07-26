import { showNotification } from "../../components/Toast/Toast";

export const getData = () => {
  showNotification({
    type: "success",
    heading: "Success",
    subHeading: "Deleted sucessfully",
  });
};
