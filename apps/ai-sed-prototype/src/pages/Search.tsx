import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { documents } from '../data/documents';
import { tasks } from '../data/tasks';

interface SearchResult {
  id: string;
  type: 'document' | 'task' | 'counterparty';
  title: string;
  subtitle?: string;
  status?: string;
  link: string;
}

export const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'documents' | 'tasks' | 'counterparties'>('all');

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = (searchQuery: string) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      setResults([]);
      return;
    }

    const foundResults: SearchResult[] = [];

    // Search documents
    documents.forEach((doc) => {
      if (
        doc.title.toLowerCase().includes(q) ||
        doc.number.toLowerCase().includes(q) ||
        doc.counterparty.toLowerCase().includes(q) ||
        doc.type.toLowerCase().includes(q)
      ) {
        foundResults.push({
          id: `doc-${doc.id}`,
          type: 'document',
          title: `${doc.number} - ${doc.title}`,
          subtitle: doc.counterparty,
          status: doc.status,
          link: `/documents/${doc.id}`,
        });
      }
    });

    // Search tasks
    tasks.forEach((task) => {
      if (
        task.title.toLowerCase().includes(q) ||
        (task.document && task.document.toLowerCase().includes(q))
      ) {
        foundResults.push({
          id: `task-${task.id}`,
          type: 'task',
          title: task.title,
          subtitle: task.document,
          status: task.deadline,
          link: task.documentId ? `/documents/${task.documentId}` : '/tasks',
        });
      }
    });

    // Search counterparties (extracted from documents)
    const counterparties = new Map<string, { name: string; docCount: number }>();
    documents.forEach((doc) => {
      const name = doc.counterparty;
      if (name.toLowerCase().includes(q)) {
        const existing = counterparties.get(name);
        if (existing) {
          existing.docCount++;
        } else {
          counterparties.set(name, { name, docCount: 1 });
        }
      }
    });

    counterparties.forEach((cp, key) => {
      foundResults.push({
        id: `cp-${key}`,
        type: 'counterparty',
        title: cp.name,
        subtitle: `${cp.docCount} документов`,
        link: `/documents?counterparty=${encodeURIComponent(cp.name)}`,
      });
    });

    setResults(foundResults);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: query });
    performSearch(query);
  };

  const filteredResults = activeTab === 'all'
    ? results
    : results.filter(r => {
        if (activeTab === 'documents') return r.type === 'document';
        if (activeTab === 'tasks') return r.type === 'task';
        if (activeTab === 'counterparties') return r.type === 'counterparty';
        return true;
      });

  const getIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <DescriptionOutlined sx={{ fontSize: 20 }} className="text-blue-500" />;
      case 'task':
        return <AssignmentOutlined sx={{ fontSize: 20 }} className="text-orange-500" />;
      case 'counterparty':
        return <BusinessOutlined sx={{ fontSize: 20 }} className="text-green-500" />;
      default:
        return <SearchOutlined sx={{ fontSize: 20 }} className="text-slate-500" />;
    }
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;

    let variant: 'success' | 'warning' | 'error' | 'default' = 'default';
    if (status === 'Согласовано') variant = 'success';
    else if (status === 'На согласовании') variant = 'warning';
    else if (status === 'Просрочено') variant = 'error';
    else if (status === 'Сегодня' || status === 'Срочно') variant = 'warning';

    return <Badge variant={variant} size="sm">{status}</Badge>;
  };

  const documentCount = results.filter(r => r.type === 'document').length;
  const taskCount = results.filter(r => r.type === 'task').length;
  const counterpartyCount = results.filter(r => r.type === 'counterparty').length;

  return (
    <Layout title="Поиск" subtitle="Результаты поиска">
      <div className="space-y-6">
        {/* Search Input */}
        <Card>
          <form onSubmit={handleSearch} className="flex items-center space-x-4">
            <div className="flex-1">
              <Input
                type="search"
                placeholder="Поиск документов, контрагентов, задач..."
                icon={<SearchOutlined sx={{ fontSize: 18 }} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Найти
            </button>
          </form>
        </Card>

        {/* AI Assistant Banner */}
        {query && (
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-4 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <SmartToyOutlined sx={{ fontSize: 24 }} />
              </div>
              <div>
                <p className="font-medium">AI Поиск</p>
                <p className="text-sm text-blue-100">
                  Найдено {results.length} результатов по запросу "{query}"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        {results.length > 0 && (
          <div className="flex space-x-2 border-b border-slate-200 pb-2">
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'all'
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              onClick={() => setActiveTab('all')}
            >
              Все ({results.length})
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'documents'
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              onClick={() => setActiveTab('documents')}
            >
              Документы ({documentCount})
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'tasks'
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              onClick={() => setActiveTab('tasks')}
            >
              Задачи ({taskCount})
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'counterparties'
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              onClick={() => setActiveTab('counterparties')}
            >
              Контрагенты ({counterpartyCount})
            </button>
          </div>
        )}

        {/* Results */}
        {query && filteredResults.length > 0 ? (
          <div className="space-y-3">
            {filteredResults.map((result) => (
              <Card
                key={result.id}
                className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                onClick={() => navigate(result.link, {
                  state: { from: 'search', fromLabel: 'Поиск', fromPath: `/search?q=${encodeURIComponent(query)}` }
                })}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    {getIcon(result.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{result.title}</p>
                    {result.subtitle && (
                      <p className="text-sm text-slate-500 truncate">{result.subtitle}</p>
                    )}
                  </div>
                  {result.status && getStatusBadge(result.status)}
                  <span className="text-xs text-slate-400 capitalize">
                    {result.type === 'document' ? 'Документ' :
                     result.type === 'task' ? 'Задача' : 'Контрагент'}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : query ? (
          <Card>
            <div className="text-center py-12">
              <SearchOutlined sx={{ fontSize: 48 }} className="text-slate-300 mb-4" />
              <p className="text-lg font-medium text-slate-600">Ничего не найдено</p>
              <p className="text-sm text-slate-500 mt-1">
                По запросу "{query}" не найдено результатов
              </p>
            </div>
          </Card>
        ) : (
          <Card>
            <div className="text-center py-12">
              <SearchOutlined sx={{ fontSize: 48 }} className="text-slate-300 mb-4" />
              <p className="text-lg font-medium text-slate-600">Введите поисковый запрос</p>
              <p className="text-sm text-slate-500 mt-1">
                Вы можете искать документы, контрагентов и задачи
              </p>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};
