import React from 'react';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';

// Country codes for phone
const countryCodes = [
  { code: '+996', country: 'KG', flag: '🇰🇬' },
  { code: '+7', country: 'RU', flag: '🇷🇺' },
  { code: '+7', country: 'KZ', flag: '🇰🇿' },
  { code: '+998', country: 'UZ', flag: '🇺🇿' },
  { code: '+992', country: 'TJ', flag: '🇹🇯' },
  { code: '+993', country: 'TM', flag: '🇹🇲' },
];

// Format phone number with spaces (XXX XXX XXX)
export const formatPhoneNumber = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  const parts = [];
  for (let i = 0; i < numbers.length && i < 9; i += 3) {
    parts.push(numbers.slice(i, i + 3));
  }
  return parts.join(' ');
};

// Parse phone to get code and number
export const parsePhone = (phone: string): { code: string; number: string } => {
  for (const { code } of countryCodes) {
    if (phone.startsWith(code)) {
      const number = phone.slice(code.length).trim();
      return { code, number: formatPhoneNumber(number) };
    }
  }
  return { code: '+996', number: formatPhoneNumber(phone.replace(/^\+?\d{1,3}\s?/, '')) };
};

interface PhoneInputProps {
  label: string;
  codeValue: string;
  numberValue: string;
  onCodeChange: (code: string) => void;
  onNumberChange: (number: string) => void;
  required?: boolean;
  placeholder?: string;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  label,
  codeValue,
  numberValue,
  onCodeChange,
  onNumberChange,
  required = false,
  placeholder = '555 123 456'
}) => {
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    onNumberChange(formatted);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onCodeChange(e.target.value);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex">
        <div className="relative">
          <select
            value={codeValue}
            onChange={handleCodeChange}
            className="h-full px-3 py-2 border border-slate-300 border-r-0 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer pr-8"
          >
            {countryCodes.map(({ code, country, flag }) => (
              <option key={`${code}-${country}`} value={code}>
                {flag} {code}
              </option>
            ))}
          </select>
          <KeyboardArrowDownOutlined
            className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            sx={{ fontSize: 16 }}
          />
        </div>
        <input
          type="tel"
          value={numberValue}
          onChange={handleNumberChange}
          placeholder={placeholder}
          maxLength={11}
          className="flex-1 px-3 py-2 border border-slate-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
        />
      </div>
    </div>
  );
};
