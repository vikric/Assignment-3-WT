import { useMemo, useRef, useState, useEffect } from "react";

type SearchableSelectProps = {
  label: string;
  options: string[];
  selectedValue: string;
  defaultValue: string;
  placeholder: string;
  onChange: (value: string) => void;
};

/**
 * Renders a searchable select field with filtered suggestions.
 *
 * @param props - Component configuration and event handlers.
 * @returns A searchable dropdown component.
 */
export default function SearchableSelect({
  label,
  options,
  selectedValue,
  defaultValue,
  placeholder,
  onChange,
}: SearchableSelectProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerReference = useRef<HTMLDivElement | null>(null);

  /**
   * Closes the dropdown when clicking outside the component.
   *
   * @returns Cleanup function.
   */
  useEffect(() => {
    function handleDocumentClick(event: MouseEvent): void {
      if (containerReference.current && !containerReference.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    }

    document.addEventListener("mousedown", handleDocumentClick);

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
    };
  }, []);

  const inputValue = isOpen || searchTerm !== "" ? searchTerm : selectedValue === defaultValue ? "" : selectedValue;

  const filteredOptions = useMemo<string[]>(() => {
    const normalizedInput = inputValue.trim().toLowerCase();

    if (normalizedInput === "") {
      return options;
    }

    return options.filter((option) => option.toLowerCase().includes(normalizedInput));
  }, [inputValue, options]);

  /**
   * Handles text input changes and opens the dropdown.
   *
   * @param value - Current input value.
   * @returns Nothing.
   */
  function handleInputChange(value: string): void {
    setSearchTerm(value);
    setIsOpen(true);

    if (value.trim() === "") {
      onChange(defaultValue);
    }
  }

  /**
   * Selects one option from the suggestion list.
   *
   * @param value - Chosen option value.
   * @returns Nothing.
   */
  function handleOptionSelect(value: string): void {
    onChange(value);
    setSearchTerm("");
    setIsOpen(false);
  }

  /**
   * Resets the field to the default value.
   *
   * @returns Nothing.
   */
  function handleClear(): void {
    onChange(defaultValue);
    setSearchTerm("");
    setIsOpen(false);
  }

  /**
   * Opens the dropdown when the input receives focus.
   *
   * @returns Nothing.
   */
  function handleFocus(): void {
    setIsOpen(true);
  }

  return (
    <div className="relative z-50" ref={containerReference}>
      <label className="mb-2 block text-sm text-white/70">{label}</label>

      <div className="relative">
        <input
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={(event) => handleInputChange(event.target.value)}
          onFocus={handleFocus}
          className="w-full rounded-xl border border-white/10 bg-white/15 px-4 py-3 pr-10 text-white outline-none placeholder:text-white/50"
        />

        {selectedValue !== defaultValue ? (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-white/60 hover:text-white"
            aria-label={`Clear ${label}`}
          >
            ×
          </button>
        ) : null}
      </div>

      {isOpen ? (
        <div className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-white/10 bg-slate-900 shadow-lg">
          <button
            type="button"
            onClick={handleClear}
            className="block w-full px-4 py-3 text-left text-white hover:bg-white/10"
          >
            {defaultValue}
          </button>

          {filteredOptions
            .filter((option) => option !== defaultValue)
            .map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleOptionSelect(option)}
                className="block w-full px-4 py-3 text-left text-white hover:bg-white/10"
              >
                {option}
              </button>
            ))}

          {filteredOptions.filter((option) => option !== defaultValue).length === 0 ? (
            <div className="px-4 py-3 text-white/50">No matches found</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
