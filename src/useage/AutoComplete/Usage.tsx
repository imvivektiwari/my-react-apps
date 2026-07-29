import { useEffect, useState } from "react";
import AutoComplete, {
  type AutoCommpleteOption,
} from "../../components/AutoComplete/AutoComplete";
import { getOptions, type UserType } from "./utils";

const Usage = () => {
  const [options, setOptions] = useState<AutoCommpleteOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getUsersOptions = async () => {
    setIsLoading(true);
    const userOptions = await getOptions();
    setOptions(userOptions);
    setIsLoading(false);
  };
  useEffect(() => {
    getUsersOptions();
  }, []);

  const handleOptionChange = (
    option?: AutoCommpleteOption | AutoCommpleteOption[] | null,
  ) => {
    console.log(option);
  };

  return (
    <div>
      <AutoComplete
        options={options}
        isLoading={isLoading}
        onChange={handleOptionChange}
        multiselect
      />
    </div>
  );
};

export default Usage;

/**
 * Should be able to pass options (static options)
 * Should be able to dynamic fetch options on type ahead (option will come from API based on typed input) Configurable
 * options should be populated in input field on click of the option from the options list
 * should have the clear option button
 *
 * */
