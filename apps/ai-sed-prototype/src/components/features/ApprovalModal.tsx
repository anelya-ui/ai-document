import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import WarningAmberOutlined from '@mui/icons-material/WarningAmberOutlined';
import LinkOutlined from '@mui/icons-material/LinkOutlined';

interface ApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApprove: (data: ApprovalData) => void;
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

export interface ApprovalData {
  comment: string;
  quickComments: string[];
  notifyAuthor: boolean;
  sendToNext: boolean;
}

export const ApprovalModal: React.FC<ApprovalModalProps> = ({
  isOpen,
  onClose,
  onApprove,
  document: doc,
}) => {
  const [comment, setComment] = useState('');
  const [quickComments, setQuickComments] = useState<string[]>([]);
  const [notifyAuthor, setNotifyAuthor] = useState(true);
  const [sendToNext, setSendToNext] = useState(true);

  const handleQuickCommentToggle = (comment: string) => {
    setQuickComments((prev) =>
      prev.includes(comment)
        ? prev.filter((c) => c !== comment)
        : [...prev, comment]
    );
  };

  const handleApprove = () => {
    onApprove({
      comment,
      quickComments,
      notifyAuthor,
      sendToNext,
    });
    onClose();
  };

  const quickCommentOptions = [
    'Согласовано без замечаний',
    'Проверено и одобрено',
    'Условия договора приемлемы',
    'Рекомендую к утверждению',
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Согласовать документ"
      icon={<CheckCircleOutlined sx={{ fontSize: 24 }} />}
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
              <p className="text-xs text-blue-600 mb-1">От</p>
              <p className="text-sm font-medium text-blue-900">{doc.author}</p>
            </div>
            <div>
              <p className="text-xs text-blue-600 mb-1">Срок действия</p>
              <p className="text-sm font-medium text-blue-900">{doc.validityPeriod}</p>
            </div>
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Комментарий к согласованию
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Добавьте комментарий (необязательно)..."
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
            rows={3}
          />
        </div>

        {/* Quick Comments */}
        <div>
          <p className="text-xs text-slate-600 mb-3">
            Все комментарии будут видны всем участникам согласования
          </p>
          <div className="grid grid-cols-2 gap-3">
            {quickCommentOptions.map((option) => (
              <label
                key={option}
                className="flex items-start space-x-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={quickComments.includes(option)}
                  onChange={() => handleQuickCommentToggle(option)}
                  className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Additional Actions */}
        <div>
          <p className="text-sm font-semibold text-slate-900 mb-3">
            Дополнительные действия
          </p>
          <div className="space-y-3">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={notifyAuthor}
                onChange={(e) => setNotifyAuthor(e.target.checked)}
                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Уведомить автора документа
                </p>
                <p className="text-xs text-slate-600">
                  Автор получит email и push уведомление о согласовании
                </p>
              </div>
            </label>

            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={sendToNext}
                onChange={(e) => setSendToNext(e.target.checked)}
                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Отправить следующему согласующему
                </p>
                <p className="text-xs text-slate-600">
                  Документ автоматически перейдет на следующий этап (Сидоров П.К.)
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Electronic Signature */}
        <div>
          <button className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
            <LinkOutlined sx={{ fontSize: 16 }} />
            <span>Электронная подпись</span>
          </button>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <WarningAmberOutlined sx={{ fontSize: 20 }} className="text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-yellow-800">
            После согласования документ автоматически перейдет к следующему участнику.
            Отменить согласование можно будет только через администратора
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Отмена
          </Button>
          <Button
            variant="success"
            onClick={handleApprove}
            className="px-6"
          >
            <CheckCircleOutlined sx={{ fontSize: 18 }} className="mr-2" />
            Согласовать документ
          </Button>
        </div>
      </div>
    </Modal>
  );
};
