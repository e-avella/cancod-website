import { ComponentProps } from 'react';
import { inputFieldCommonClassesGenerator } from '../common/styles';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectInputProps extends ComponentProps<'select'> {
  options: SelectOption[];
  placeholder?: string;
}

export function SelectInput({
  options,
  placeholder,
  className,
  ...props
}: SelectInputProps) {
  return (
    <select
      {...props}
      className={inputFieldCommonClassesGenerator({ className })}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
