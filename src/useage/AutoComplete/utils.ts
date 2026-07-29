import type { AutoCommpleteOption } from "../../components/AutoComplete/AutoComplete";
import options from "./options.json";

export type UserType = {
  id: string;
  name: string;
};

export const getOptions = async (): Promise<AutoCommpleteOption[]> => {
  const data: any = options;
  const userOptions = data.map((option: UserType) => {
    return {
      id: option.id,
      label: option.name,
    };
  });

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(userOptions);
    }, 2000);
  });
};
