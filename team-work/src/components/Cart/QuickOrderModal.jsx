import React, { useState } from 'react';
import { X, Zap, CheckCircle2, Check } from 'lucide-react';
import { useStore, ORDER_STATUS_LABELS } from '../../context/StoreContext.jsx';

const money = (n) => `${Number(n || 0).toLocaleString('ru-RU')} ₽`;

const QUICK_CSS = `
.lala-qo__overlay {
  position: fixed;
  inset: 0;
  z-index: 220;
  background: rgba(20, 22, 31, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow-y: auto;
}
.lala-qo {
  width: 100%;
  max-width: 440px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 24px 60px rgba(20, 22, 31, 0.28);
  overflow: hidden;
  animation: lala-qo-in 0.18s ease;
}
@keyframes lala-qo-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.lala-qo__head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 16px 20px; border-bottom: 1px solid #eef0f4;
}
.lala-qo__title { margin: 0; font-size: 17px; font-weight: 700; color: #222533; display: flex; align-items: center; gap: 8px; }
.lala-qo__title svg { color: #e0a800; }
.lala-qo__close {
  border: none; background: #f3f4f8; color: #5b6070; width: 32px; height: 32px;
  border-radius: 50%; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
}
.lala-qo__close:hover { background: #e8eaf1; color: #222533; }
.lala-qo__body { padding: 18px 20px 22px; }
.lala-qo__product {
  display: flex; align-items: center; gap: 12px; margin-bottom: 16px;
  background: #f7f8fa; border-radius: 10px; padding: 10px;
}
.lala-qo__product-img { width: 54px; height: 54px; border-radius: 8px; overflow: hidden; background: #eef0f4; flex-shrink: 0; }
.lala-qo__product-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lala-qo__product-name { margin: 0 0 3px; font-size: 13px; font-weight: 600; color: #222533; line-height: 1.3; }
.lala-qo__product-price { font-size: 13.5px; font-weight: 700; color: #1f222e; }
.lala-qo__field { margin-bottom: 12px; }
.lala-qo__input, .lala-qo__textarea {
  width: 100%; box-sizing: border-box; border: 1px solid #dfe2eb; background: #f7f8fa;
  border-radius: 9px; padding: 10px 12px; font-size: 13.5px; color: #222533; outline: none; font-family: inherit;
}
.lala-qo__input:focus, .lala-qo__textarea:focus { background: #fff; border-color: #ffd24d; }
.lala-qo__textarea { resize: vertical; min-height: 60px; }
.lala-qo__error { display: block; margin-top: 4px; font-size: 11.5px; color: #e04949; font-weight: 600; }
.lala-qo__submit {
  width: 100%; margin-top: 6px; border: none; border-radius: 999px; background: #ffd24d;
  color: #222533; font-size: 14px; font-weight: 800; padding: 12px 18px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
}
.lala-qo__submit:hover { background: #f5c332; }
.lala-qo__done { text-align: center; padding: 8px 0 2px; }
.lala-qo__done-icon { color: #62bc46; margin-bottom: 10px; }
.lala-qo__done h3 { margin: 0 0 8px; font-size: 18px; color: #222533; }
.lala-qo__done p { margin: 0 0 5px; font-size: 13.5px; color: #6b7182; }
.lala-qo__done strong { color: #222533; }
.lala-qo__badge {
  display: inline-flex; align-items: center; gap: 6px; margin: 10px 0 14px;
  background: #eefbf0; color: #2f7a3f; border-radius: 999px; padding: 6px 14px; font-size: 12px; font-weight: 700;
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-quickorder-style')) {
  const style = document.createElement('style');
  style.id = 'lala-quickorder-style';
  style.textContent = QUICK_CSS;
  document.head.appendChild(style);
}

export function QuickOrderModal({ product, onClose, onCompleted }) {
  const { createOrder } = useStore();
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', comment: '' });
  const [errors, setErrors] = useState({});
  const [createdOrder, setCreatedOrder] = useState(null);

  if (!product) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Укажите имя и фамилию';
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) next.phone = 'Укажите телефон';
    else if (phoneDigits.length < 7) next.phone = 'Телефон слишком короткий';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Некорректный e-mail';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const order = createOrder({
      items: [
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          size: product.sizes && product.sizes.length > 0 ? product.sizes[0] : null,
        },
      ],
      total: product.price,
      comment: form.comment.trim(),
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      source: 'quick',
    });

    setCreatedOrder(order);
    if (onCompleted) onCompleted(order);
  };

  return (
    <div
      className="lala-qo__overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Купить в 1 клик"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lala-qo" onMouseDown={(e) => e.stopPropagation()}>
        <div className="lala-qo__head">
          <h2 className="lala-qo__title">
            <Zap size={18} />
            Купить в 1 клик
          </h2>
          <button type="button" className="lala-qo__close" onClick={onClose} aria-label="Закрыть">
            <X size={18} />
          </button>
        </div>

        <div className="lala-qo__body">
          {createdOrder ? (
            <div className="lala-qo__done">
              <CheckCircle2 size={48} strokeWidth={1.6} className="lala-qo__done-icon" />
              <h3>Заявка принята!</h3>
              <p>
                Номер заказа: <strong>#{createdOrder.id}</strong>
              </p>
              <p>
                Сумма: <strong>{money(createdOrder.total)}</strong>
              </p>
              <span className="lala-qo__badge">
                <Check size={13} strokeWidth={3} />
                {ORDER_STATUS_LABELS[createdOrder.status] || createdOrder.status}
              </span>
              <button type="button" className="lala-qo__submit" onClick={onClose}>
                Готово
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="lala-qo__product">
                <div className="lala-qo__product-img">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <div>
                  <p className="lala-qo__product-name">{product.name}</p>
                  <div className="lala-qo__product-price">{money(product.price)}</div>
                </div>
              </div>

              <div className="lala-qo__field">
                <input
                  className="lala-qo__input"
                  placeholder="ФИО"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  aria-label="ФИО"
                />
                {errors.fullName && <span className="lala-qo__error">{errors.fullName}</span>}
              </div>

              <div className="lala-qo__field">
                <input
                  className="lala-qo__input"
                  placeholder="Телефон"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  aria-label="Телефон"
                />
                {errors.phone && <span className="lala-qo__error">{errors.phone}</span>}
              </div>

              <div className="lala-qo__field">
                <input
                  className="lala-qo__input"
                  placeholder="E-mail (необязательно)"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-label="E-mail"
                />
                {errors.email && <span className="lala-qo__error">{errors.email}</span>}
              </div>

              <div className="lala-qo__field">
                <textarea
                  className="lala-qo__textarea"
                  placeholder="Комментарий"
                  value={form.comment}
                  onChange={(e) => updateField('comment', e.target.value)}
                />
              </div>

              <button type="submit" className="lala-qo__submit">
                <Zap size={16} />
                Заказать в 1 клик
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuickOrderModal;
