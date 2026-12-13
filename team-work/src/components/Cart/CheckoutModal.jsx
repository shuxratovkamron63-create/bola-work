import React, { useState } from 'react';
import {
  X,
  Check,
  CheckCircle2,
  ChevronLeft,
  MapPin,
  CreditCard,
  Truck,
  User,
  ShoppingBag,
} from 'lucide-react';
import { useStore, ORDER_STATUS_LABELS } from '../../context/StoreContext.jsx';

const money = (n) => `${Number(n || 0).toLocaleString('ru-RU')} ₽`;

const REGIONS = [
  'Москва',
  'Московская область',
  'Санкт-Петербург',
  'Ленинградская область',
  'Ташкент',
  'Самарканд',
  'Другой регион',
];

const DELIVERY_OPTIONS = [
  { value: 'courier', label: 'Курьером до двери', note: '1–2 дня · 350 ₽' },
  { value: 'pickup', label: 'Самовывоз из магазина', note: 'Бесплатно · сегодня' },
  { value: 'post', label: 'Почтой России', note: '3–7 дней · 250 ₽' },
];

const PAYMENT_OPTIONS = [
  { value: 'online', label: 'Картой онлайн' },
  { value: 'cash', label: 'При получении' },
  { value: 'sbp', label: 'СБП по QR-коду' },
];

const CHECKOUT_CSS = `
.lala-co__overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(20, 22, 31, 0.5);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 28px 16px;
  overflow-y: auto;
}
.lala-co {
  width: 100%;
  max-width: 720px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 24px 60px rgba(20, 22, 31, 0.28);
  overflow: hidden;
  animation: lala-co-in 0.18s ease;
}
@keyframes lala-co-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.lala-co__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 22px;
  border-bottom: 1px solid #eef0f4;
}
.lala-co__title { margin: 0; font-size: 19px; font-weight: 700; color: #222533; }
.lala-co__close {
  border: none;
  background: #f3f4f8;
  color: #5b6070;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.lala-co__close:hover { background: #e8eaf1; color: #222533; }
.lala-co__body { padding: 20px 22px 24px; }
.lala-co__steps {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}
.lala-co__step {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 600;
  color: #a0a5b3;
}
.lala-co__step.is-active { color: #222533; }
.lala-co__step-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #eef0f4;
  color: #8c92a2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}
.lala-co__step.is-active .lala-co__step-dot { background: #ffd24d; color: #222533; }
.lala-co__step.is-done .lala-co__step-dot { background: #62bc46; color: #fff; }
.lala-co__step-line { flex: 1; height: 1px; background: #eef0f4; }
.lala-co__items { display: flex; flex-direction: column; }
.lala-co__item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f2f6;
}
.lala-co__item:last-child { border-bottom: none; }
.lala-co__item-img {
  width: 60px; height: 60px; border-radius: 8px; overflow: hidden; background: #eef0f4; flex-shrink: 0;
}
.lala-co__item-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lala-co__item-name { margin: 0 0 3px; font-size: 13.5px; font-weight: 600; color: #222533; }
.lala-co__item-meta { font-size: 12px; color: #8c92a2; }
.lala-co__item-price { margin-left: auto; font-size: 14px; font-weight: 700; color: #1f222e; white-space: nowrap; }
.lala-co__total {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-top: 14px; padding-top: 14px; border-top: 1px solid #eef0f4;
}
.lala-co__total span { font-size: 14px; font-weight: 600; color: #222533; }
.lala-co__total strong { font-size: 22px; font-weight: 800; color: #222533; }
.lala-co__foot { display: flex; gap: 12px; margin-top: 20px; }
.lala-co__btn {
  flex: 1;
  border: none;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  padding: 12px 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
}
.lala-co__btn--primary { background: #ffd24d; color: #222533; }
.lala-co__btn--primary:hover:not(:disabled) { background: #f5c332; }
.lala-co__btn--primary:disabled { background: #e5e7ec; color: #8f95a5; cursor: not-allowed; }
.lala-co__btn--ghost { background: #f3f4f8; color: #2c3040; flex: 0 0 auto; }
.lala-co__btn--ghost:hover { background: #e8eaf1; }
.lala-co__form { display: flex; flex-direction: column; gap: 18px; }
.lala-co__group { display: flex; flex-direction: column; gap: 8px; }
.lala-co__label {
  display: flex; align-items: center; gap: 6px;
  font-size: 12.5px; font-weight: 700; color: #454a5c;
}
.lala-co__grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.lala-co__input, .lala-co__select, .lala-co__textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #dfe2eb;
  background: #f7f8fa;
  border-radius: 9px;
  padding: 10px 12px;
  font-size: 13.5px;
  color: #222533;
  outline: none;
  font-family: inherit;
}
.lala-co__input:focus, .lala-co__select:focus, .lala-co__textarea:focus {
  background: #fff; border-color: #ffd24d;
}
.lala-co__textarea { resize: vertical; min-height: 68px; }
.lala-co__options { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.lala-co__option {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  border: 1.5px solid #e1e4ec;
  border-radius: 10px;
  padding: 11px 12px;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
  font-size: 12.5px;
  color: #2c3040;
}
.lala-co__option:hover { border-color: #f0d27a; }
.lala-co__option.is-active { border-color: #ffd24d; background: #fffbeb; }
.lala-co__option strong { font-size: 13px; font-weight: 700; }
.lala-co__option small { color: #8c92a2; font-size: 11.5px; }
.lala-co__error { font-size: 11.5px; color: #e04949; font-weight: 600; }
.lala-co__done { text-align: center; padding: 12px 0 4px; }
.lala-co__done-icon { color: #62bc46; margin-bottom: 12px; }
.lala-co__done h3 { margin: 0 0 8px; font-size: 20px; color: #222533; }
.lala-co__done p { margin: 0 0 6px; font-size: 13.5px; color: #6b7182; }
.lala-co__done strong { color: #222533; }
.lala-co__done-badge {
  display: inline-flex; align-items: center; gap: 6px;
  margin-top: 10px; background: #eefbf0; color: #2f7a3f;
  border-radius: 999px; padding: 6px 14px; font-size: 12.5px; font-weight: 700;
}
@media (max-width: 640px) {
  .lala-co__grid2 { grid-template-columns: 1fr; }
  .lala-co__options { grid-template-columns: 1fr; }
  .lala-co__foot { flex-direction: column-reverse; }
  .lala-co__btn--ghost { flex: 1; }
  .lala-co__overlay { padding: 12px; }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-checkout-style')) {
  const style = document.createElement('style');
  style.id = 'lala-checkout-style';
  style.textContent = CHECKOUT_CSS;
  document.head.appendChild(style);
}

const plural = (n, one, few, many) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export function CheckoutModal({ items = [], onClose, onCompleted, onAfterRemove }) {
  const { createOrder } = useStore();
  const [step, setStep] = useState('items');
  const [createdOrder, setCreatedOrder] = useState(null);

  const [form, setForm] = useState({
    region: REGIONS[0],
    delivery: DELIVERY_OPTIONS[0].value,
    payment: PAYMENT_OPTIONS[0].value,
    fullName: '',
    phone: '',
    email: '',
    comment: '',
  });
  const [errors, setErrors] = useState({});

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Укажите имя и фамилию';
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (!form.phone.trim()) next.phone = 'Укажите телефон';
    else if (phoneDigits.length < 7) next.phone = 'Телефон слишком короткий';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Некорректный e-mail';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const orderItems = items.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      size: item.sizes && item.sizes.length > 0 ? item.sizes[0] : null,
    }));

    const order = createOrder({
      items: orderItems,
      total,
      region: form.region,
      delivery: form.delivery,
      payment: form.payment,
      comment: form.comment.trim(),
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      },
      source: 'cart',
    });

    if (onAfterRemove) {
      onAfterRemove(items.map((item) => item.id));
    }
    setCreatedOrder(order);
    setStep('done');
    if (onCompleted) onCompleted(order);
  };

  return (
    <div
      className="lala-co__overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Оформление заказа"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lala-co" onMouseDown={(e) => e.stopPropagation()}>
        <div className="lala-co__head">
          <h2 className="lala-co__title">
            {step === 'items' && 'Товары в заказе'}
            {step === 'form' && 'Оформить заказ'}
            {step === 'done' && 'Заказ оформлен'}
          </h2>
          <button
            type="button"
            className="lala-co__close"
            onClick={onClose}
            aria-label="Закрыть"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lala-co__body">
          {step !== 'done' && (
            <div className="lala-co__steps">
              <span className={`lala-co__step ${step === 'items' ? 'is-active' : 'is-done'}`}>
                <span className="lala-co__step-dot">
                  {step === 'form' ? <Check size={12} strokeWidth={3} /> : 1}
                </span>
                Товары
              </span>
              <span className="lala-co__step-line" />
              <span className={`lala-co__step ${step === 'form' ? 'is-active' : ''}`}>
                <span className="lala-co__step-dot">2</span>
                Данные
              </span>
            </div>
          )}

          {step === 'items' && (
            <>
              <div className="lala-co__items">
                {items.map((item) => (
                  <div className="lala-co__item" key={item.id}>
                    <div className="lala-co__item-img">
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </div>
                    <div>
                      <p className="lala-co__item-name">{item.name}</p>
                      <div className="lala-co__item-meta">
                        {item.color ? `${item.color} · ` : ''}
                        {item.quantity} шт. × {money(item.price)}
                      </div>
                    </div>
                    <div className="lala-co__item-price">{money(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>

              <div className="lala-co__total">
                <span>
                  Итого · {itemsCount} {plural(itemsCount, 'товар', 'товара', 'товаров')}
                </span>
                <strong>{money(total)}</strong>
              </div>

              <div className="lala-co__foot">
                <button type="button" className="lala-co__btn lala-co__btn--ghost" onClick={onClose}>
                  <ChevronLeft size={17} />
                  В корзину
                </button>
                <button
                  type="button"
                  className="lala-co__btn lala-co__btn--primary"
                  onClick={() => setStep('form')}
                >
                  Оформить заказ
                </button>
              </div>
            </>
          )}

          {step === 'form' && (
            <form className="lala-co__form" onSubmit={handleSubmit} noValidate>
              <div className="lala-co__group">
                <label className="lala-co__label" htmlFor="co-region">
                  <MapPin size={15} /> Регион
                </label>
                <select
                  id="co-region"
                  className="lala-co__select"
                  value={form.region}
                  onChange={(e) => updateField('region', e.target.value)}
                >
                  {REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lala-co__group">
                <span className="lala-co__label">
                  <Truck size={15} /> Доставка
                </span>
                <div className="lala-co__options">
                  {DELIVERY_OPTIONS.map((option) => (
                    <label
                      key={option.value}
                      className={`lala-co__option ${
                        form.delivery === option.value ? 'is-active' : ''
                      }`}
                    >
                      <strong>{option.label}</strong>
                      <small>{option.note}</small>
                      <input
                        type="radio"
                        name="delivery"
                        value={option.value}
                        checked={form.delivery === option.value}
                        onChange={() => updateField('delivery', option.value)}
                        hidden
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="lala-co__group">
                <span className="lala-co__label">
                  <CreditCard size={15} /> Оплата
                </span>
                <div className="lala-co__options">
                  {PAYMENT_OPTIONS.map((option) => (
                    <label
                      key={option.value}
                      className={`lala-co__option ${
                        form.payment === option.value ? 'is-active' : ''
                      }`}
                    >
                      <strong>{option.label}</strong>
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={form.payment === option.value}
                        onChange={() => updateField('payment', option.value)}
                        hidden
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="lala-co__group">
                <span className="lala-co__label">
                  <User size={15} /> Покупатель
                </span>
                <div className="lala-co__grid2">
                  <div>
                    <input
                      className="lala-co__input"
                      placeholder="ФИО"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-label="ФИО"
                    />
                    {errors.fullName && <span className="lala-co__error">{errors.fullName}</span>}
                  </div>
                  <div>
                    <input
                      className="lala-co__input"
                      placeholder="Телефон"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-label="Телефон"
                    />
                    {errors.phone && <span className="lala-co__error">{errors.phone}</span>}
                  </div>
                </div>
                <div>
                  <input
                    className="lala-co__input"
                    placeholder="E-mail (необязательно)"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-label="E-mail"
                  />
                  {errors.email && <span className="lala-co__error">{errors.email}</span>}
                </div>
              </div>

              <div className="lala-co__group">
                <label className="lala-co__label" htmlFor="co-comment">
                  Комментарий к заказу
                </label>
                <textarea
                  id="co-comment"
                  className="lala-co__textarea"
                  placeholder="Например: позвонить за час до доставки"
                  value={form.comment}
                  onChange={(e) => updateField('comment', e.target.value)}
                />
              </div>

              <div className="lala-co__foot">
                <button
                  type="button"
                  className="lala-co__btn lala-co__btn--ghost"
                  onClick={() => setStep('items')}
                >
                  <ChevronLeft size={17} />
                  Назад
                </button>
                <button type="submit" className="lala-co__btn lala-co__btn--primary">
                  <ShoppingBag size={17} />
                  Подтвердить заказ · {money(total)}
                </button>
              </div>
            </form>
          )}

          {step === 'done' && createdOrder && (
            <div className="lala-co__done">
              <CheckCircle2 size={54} strokeWidth={1.6} className="lala-co__done-icon" />
              <h3>Спасибо за заказ!</h3>
              <p>
                Номер заказа: <strong>#{createdOrder.id}</strong>
              </p>
              <p>
                Сумма: <strong>{money(createdOrder.total)}</strong>
              </p>
              <p>Мы свяжемся с вами по телефону {form.phone} для подтверждения.</p>
              <span className="lala-co__done-badge">
                <Check size={14} strokeWidth={3} />
                Статус: {ORDER_STATUS_LABELS[createdOrder.status] || createdOrder.status}
              </span>
              <div className="lala-co__foot">
                <button type="button" className="lala-co__btn lala-co__btn--primary" onClick={onClose}>
                  Продолжить покупки
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
