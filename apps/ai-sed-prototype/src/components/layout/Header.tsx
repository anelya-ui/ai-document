import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import AddOutlined from '@mui/icons-material/AddOutlined';
import ChevronRightOutlined from '@mui/icons-material/ChevronRightOutlined';
import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { currentUser } from '../../data/users';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
  showAddButton?: boolean;
  addButtonText?: string;
  onAddClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, breadcrumbs, showBackButton, showAddButton, addButtonText = 'Добавить', onAddClick }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const currentDate = new Date();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Format: "среда, 14 января 2026 г."
  const weekday = currentDate.toLocaleDateString('ru-RU', { weekday: 'long' });
  const day = currentDate.getDate();
  const month = currentDate.toLocaleDateString('ru-RU', { month: 'long' });
  const year = currentDate.getFullYear();
  const dateString = `${weekday}, ${day} ${month} ${year} г.`;

  const timeString = currentDate.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white border-b border-slate-200 px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
            >
              <ArrowBackOutlined sx={{ fontSize: 20 }} className="text-slate-700" />
            </button>
          )}
          <div>
            {title ? (
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                {breadcrumbs && breadcrumbs.length > 0 && (
                  <nav className="flex items-center space-x-1 mt-1">
                    {breadcrumbs.map((item, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && (
                          <ChevronRightOutlined sx={{ fontSize: 16 }} className="text-slate-400" />
                        )}
                        {item.href ? (
                          <Link
                            to={item.href}
                            className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <span className="text-sm text-slate-900">{item.label}</span>
                        )}
                      </React.Fragment>
                    ))}
                  </nav>
                )}
                {subtitle && !breadcrumbs && <p className="text-sm text-slate-600 mt-1">{subtitle}</p>}
              </div>
            ) : (
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Добрый день, {currentUser.name.split(' ')[0]}!
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  {dateString} • {timeString}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {showAddButton && (
            <Button variant="primary" onClick={onAddClick}>
              <AddOutlined sx={{ fontSize: 18 }} className="mr-2" />
              {addButtonText}
            </Button>
          )}
          <form onSubmit={handleSearch} className="relative w-[480px]">
            <Input
              type="search"
              placeholder="Поиск документов, контрагентов, задач..."
              icon={<SearchOutlined sx={{ fontSize: 18 }} />}
              className="pr-20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5"
            >
              AI
            </Button>
          </form>
          <button
            className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            onClick={() => navigate('/users/1', { state: { from: 'header', fromLabel: 'Главная', fromPath: '/' } })}
          >
            <PersonOutlined sx={{ fontSize: 20 }} />
          </button>
        </div>
      </div>
    </div>
  );
};
