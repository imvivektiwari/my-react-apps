import { useEffect, useRef, useState } from "react";
import "./autoComplete.css";

export type AutoCommpleteOption = {
  id: string;
  label: string;
};

interface AutoCompleteProps {
  options: AutoCommpleteOption[];
  isLoading: boolean;
  multiselect: boolean;
  onChange: (
    option?: AutoCommpleteOption | AutoCommpleteOption[] | null,
  ) => void;
}

const AutoComplete = ({
  options,
  isLoading,
  onChange,
  multiselect = false,
}: AutoCompleteProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inputOptions, setInputOptions] = useState<AutoCommpleteOption[]>([]);
  const [inputFocus, setInputFocus] = useState(false);
  const [search, setSearch] = useState<string>("");
  const [list, setList] = useState<AutoCommpleteOption[]>(options);

  useEffect(() => {
    const handleBlur = (event: MouseEvent) => {
      if (!containerRef?.current?.contains(event.target as Node)) {
        setInputFocus(false);
        if (!inputOptions.length) {
          handleClearSearch();
        }
      }
    };

    document.addEventListener("mousedown", handleBlur);

    return () => {
      document.removeEventListener("mousedown", handleBlur);
    };
  }, [containerRef, inputOptions]);

  useEffect(() => {
    setList(options);
  }, [options]);

  useEffect(() => {
    const searchValue = search?.toLocaleLowerCase()?.trim();
    if (!searchValue) {
      setList(options);
      return;
    }

    const filteredOptions = options.filter((option: AutoCommpleteOption) => {
      return option.label?.toLocaleLowerCase()?.includes(searchValue);
    });
    setList(filteredOptions);
  }, [search]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event?.target.value;
    setSearch(value);
  };

  const handleClearSearch = () => {
    setSearch("");
    setInputOptions([]);
    if (multiselect) {
      onChange([]);
    } else {
      onChange(null);
    }
  };

  const handleOptionChange = (event: React.MouseEvent<HTMLDivElement>) => {
    //@ts-ignore
    const optionId = event.target?.dataset?.optionid;
    if (!optionId) return;
    const option = list.find((option) => option.id == optionId);
    if (option?.id) {
      setSearch("");
      setInputFocus(false);

      const newOptions = [...inputOptions];
      newOptions.push(option);

      if (multiselect) {
        onChange(newOptions);
      } else {
        onChange(newOptions[0]);
      }

      setInputOptions(newOptions);
    }
  };

  const labels = inputOptions?.map((option) => option.label).join(", ");

  return (
    <div className="autocomplete-container" ref={containerRef}>
      <div>
        <input
          type="text"
          value={search || labels || ""}
          onChange={handleSearch}
          onFocus={() => setInputFocus(true)}
          disabled={isLoading}
        />
        <button onClick={handleClearSearch}>Clear</button>
      </div>
      {inputFocus && (
        <div className="options-container" onClick={handleOptionChange}>
          {list.map((option, index) => {
            const isActive = inputOptions.find(
              (selectOption) => selectOption.id === option.id,
            );
            return (
              <p
                key={index}
                className={`option ${isActive ? "active" : ""}`}
                data-optionid={option.id}
              >
                {option.label}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AutoComplete;
