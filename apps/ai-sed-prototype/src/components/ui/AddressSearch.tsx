import React, { useState, useRef, useEffect } from 'react';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';

interface AddressSearchProps {
  value: string;
  onChange: (address: string) => void;
  label?: string;
  required?: boolean;
  placeholder?: string;
}

// Mock address suggestions for Kyrgyzstan
const addressSuggestions = [
  { city: 'Бишкек', street: 'ул. Чуй', building: '1' },
  { city: 'Бишкек', street: 'ул. Чуй', building: '123' },
  { city: 'Бишкек', street: 'ул. Чуй', building: '265' },
  { city: 'Бишкек', street: 'пр. Манаса', building: '40' },
  { city: 'Бишкек', street: 'пр. Манаса', building: '55' },
  { city: 'Бишкек', street: 'ул. Киевская', building: '77' },
  { city: 'Бишкек', street: 'ул. Киевская', building: '96' },
  { city: 'Бишкек', street: 'ул. Московская', building: '12' },
  { city: 'Бишкек', street: 'ул. Московская', building: '189' },
  { city: 'Бишкек', street: 'ул. Токтогула', building: '45' },
  { city: 'Бишкек', street: 'ул. Токтогула', building: '125' },
  { city: 'Бишкек', street: 'ул. Абдрахманова', building: '150' },
  { city: 'Бишкек', street: 'ул. Боконбаева', building: '88' },
  { city: 'Бишкек', street: 'ул. Исанова', building: '23' },
  { city: 'Бишкек', street: 'ул. Жибек Жолу', building: '517' },
  { city: 'Ош', street: 'ул. Ленина', building: '45' },
  { city: 'Ош', street: 'ул. Курманжан Датка', building: '12' },
  { city: 'Ош', street: 'ул. Масалиева', building: '78' },
  { city: 'Джалал-Абад', street: 'ул. Ленина', building: '34' },
  { city: 'Каракол', street: 'ул. Гебзе', building: '56' },
  { city: 'Токмок', street: 'ул. Фрунзе', building: '23' },
  { city: 'Нарын', street: 'ул. Ленина', building: '15' },
  { city: 'Талас', street: 'ул. Бердике Баатыра', building: '44' },
];

const formatAddress = (addr: { city: string; street: string; building: string }) => {
  return `г. ${addr.city}, ${addr.street}, ${addr.building}`;
};

export const AddressSearch: React.FC<AddressSearchProps> = ({
  value,
  onChange,
  label,
  required = false,
  placeholder = 'Начните вводить адрес...'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(value);
  const [filteredSuggestions, setFilteredSuggestions] = useState<typeof addressSuggestions>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter suggestions based on query
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const query = searchQuery.toLowerCase();
      const filtered = addressSuggestions.filter(addr => {
        const fullAddress = formatAddress(addr).toLowerCase();
        return fullAddress.includes(query) ||
          addr.city.toLowerCase().includes(query) ||
          addr.street.toLowerCase().includes(query);
      });
      setFilteredSuggestions(filtered.slice(0, 8));
      setIsOpen(filtered.length > 0);
    } else {
      setFilteredSuggestions([]);
      setIsOpen(false);
    }
  }, [searchQuery]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchQuery(newValue);
    onChange(newValue);
  };

  const handleSelectAddress = (addr: typeof addressSuggestions[0]) => {
    const formatted = formatAddress(addr);
    setSearchQuery(formatted);
    onChange(formatted);
    setIsOpen(false);
  };

  const handleFocus = () => {
    if (filteredSuggestions.length > 0) {
      setIsOpen(true);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <SearchOutlined
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          sx={{ fontSize: 20 }}
        />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
        />
      </div>

      {isOpen && filteredSuggestions.length > 0 && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden">
          {filteredSuggestions.map((addr, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSelectAddress(addr)}
              className="w-full px-3 py-2.5 flex items-center space-x-3 hover:bg-slate-50 transition-colors text-left border-b border-slate-100 last:border-0"
            >
              <LocationOnOutlined className="text-slate-400 flex-shrink-0" sx={{ fontSize: 20 }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900 truncate">{formatAddress(addr)}</p>
                <p className="text-xs text-slate-500">{addr.city}, Кыргызстан</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
