import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import CancelOutlined from '@mui/icons-material/CancelOutlined';
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined';
import { Toast } from '../ui/Toast';

interface RejectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReject: (data: RejectionData) => void;
  document: {
    number: string;
    title: string;
    counterparty: string;
    amount: number;
    currency: string;
    author: string;
    validityPeriod: string;
  };
}

export interface RejectionData {
  reason: string;
  description: string;
  quickReasons: string[];
  returnToAuthor: boolean;
  notifyAll: boolean;
}

const rejectionReasons = [
  'Неверная сумма договора',
  'Отсутствует подпись контрагента',
  'Требуется согласование юриста',
  'Не указаны реквизиты',
  'Не приложены сканы',
];

export const RejectionModal: React.FC<RejectionModalProps> = ({
  isOpen,
  onClose,
  onReject,
  document: doc,
}) => {
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [quickReasons, setQuickReasons] = useState<string[]>([]);
  const [returnToAuthor, setReturnToAuthor] = useState(true);
  const [notifyAll, setNotifyAll] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);

  const handleQuickReasonToggle = (reasonItem: string) => {
    setQuickReasons((prev) =>
      prev.includes(reasonItem)
        ? prev.filter((r) => r !== reasonItem)
        : [...prev, reasonItem]
    );
  };

  const handleReject = () => {
    if (!reason || !description) {
      setToast({ message: 'Пожалуйста, заполните все обязательные поля', type: 'warning' });
      return;
    }

    onReject({
      reason,
      description,
      quickReasons,
      returnToAuthor,
      notifyAll,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Отклонить документ"
      icon={<CancelOutlined sx={{ fontSize: 24 }} className="text-red-600" />}
      maxWidth="md"
    >
      <div className="space-y-6">
        {/* Document Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-bold text-blue-900 mb-3">
            {doc.title} {doc.number}
          </h3>
          <div className="text-xs text-blue-800 mb-2">{doc.counterparty}</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-blue-600 mb-1">Тип документа</p>
              <p className="text-sm font-medium text-blue-900">Договор поставки</p>
            </div>
            <div>
              <p className="text-xs text-blue-600 mb-1">Сумма</p>
              <p className="text-sm font-medium text-blue-900">
                {new Intl.NumberFormat('ru-RU').format(doc.amount)} {doc.currency}
              </p>
            </div>
            <div>
              <p className="text-xs text-blue-600 mb-1">Автор</p>
              <p className="text-sm font-medium text-blue-900">{doc.author}</p>
            </div>
            <div>
              <p className="text-xs text-blue-600 mb-1">Срок действия</p>
              <p className="text-sm font-medium text-blue-900">{doc.validityPeriod}</p>
            </div>
          </div>
        </div>

        {/* Reason Dropdown */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Причина отклонения <span className="text-red-600">*</span>
          </label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
            required
          >
            <option value="">Выберите причину</option>
            <option value="incorrect_amount">Неверная сумма</option>
            <option value="missing_signature">Отсутствует подпись</option>
            <option value="legal_review">Требуется согласование юриста</option>
            <option value="missing_details">Не указаны реквизиты</option>
            <option value="missing_scans">Не приложены сканы</option>
            <option value="other">Другое</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Подробное описание <span className="text-red-600">*</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Укажите конкретные замечания и рекомендации по исправлению..."
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm resize-none"
            rows={4}
            required
          />
        </div>

        {/* Quick Reasons */}
        <div>
          <p className="text-xs text-slate-600 mb-3">
            Детальнее опишите причину отклонения. Это поможет автору быстрее внести правки.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {rejectionReasons.map((reasonItem) => (
              <label
                key={reasonItem}
                className="flex items-start space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={quickReasons.includes(reasonItem)}
                  onChange={() => handleQuickReasonToggle(reasonItem)}
                  className="mt-0.5 rounded text-red-600 focus:ring-red-500"
                />
                <span className="text-sm text-slate-700">{reasonItem}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Actions After Rejection */}
        <div>
          <p className="text-sm font-semibold text-slate-900 mb-3">
            Действия после отклонения
          </p>
          <div className="space-y-3">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={returnToAuthor}
                onChange={(e) => setReturnToAuthor(e.target.checked)}
                className="mt-0.5 rounded text-red-600 focus:ring-red-500"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Вернуть автору на доработку
                </p>
                <p className="text-xs text-slate-600">
                  Документ вернется автору (Иванов И.И.) с вашими замечаниями
                </p>
              </div>
            </label>

            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyAll}
                onChange={(e) => setNotifyAll(e.target.checked)}
                className="mt-0.5 rounded text-red-600 focus:ring-red-500"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Уведомить всех участников
                </p>
                <p className="text-xs text-slate-600">
                  Все участники согласования получат уведомление об отклонении
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start space-x-3 mb-3">
            <ErrorOutlineOutlined sx={{ fontSize: 20 }} className="text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-red-900">Внимание!</p>
          </div>
          <div className="text-xs text-red-800 space-y-1 ml-8">
            <p>• После отклонения документ будет возвращен автору на доработку</p>
            <p>• Процесс согласования будет остановлен</p>
            <p>• Автор получит уведомление с причиной отклонения</p>
            <p>• Документ вернется в статус "На доработке"</p>
            <p>• История отклонения будет зафиксирована в системе</p>
            <p>• Потребуется повторное прохождение маршрута согласования</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Отмена
          </Button>
          <Button
            variant="error"
            onClick={handleReject}
            className="px-6"
          >
            <CancelOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Отклонить документ
          </Button>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </Modal>
  );
};
