import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CreditCard, MapPin, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import Dialog from './Dialog';
import { useRouter } from '../lib/router-context';
import { photo, photoSrcSet } from '../lib/media';
import { money, tomorrow } from '../lib/format';

function OrderSummary({ items, subtotal, saving, shipping, total }) {
  return <div className="order-summary" aria-label="Order summary">
    <h3>Order summary</h3>
    {items.map(item => <p className="review-line" key={item.key}><span>{item.qty} × {item.name}<small>{item.portion}</small></span>{money(item.price * item.qty)}</p>)}
    <div className="totals">
      <p><span>Subtotal</span>{money(subtotal)}</p>
      {saving > 0 && <p><span>Welcome benefit · 10%</span>−{money(saving)}</p>}
      <p><span>Delivery</span>{shipping ? money(shipping) : 'Complimentary'}</p>
      <strong><span>Demo total</span>{money(total)}</strong>
    </div>
  </div>;
}

export default function BagDrawer({ onClose, cart, checkout }) {
  const { navigate } = useRouter();
  const { cart: items, subtotal, saving, shipping, total, code, setCode, codeError, applyCode, changeQty, removeItem, clearCart } = cart;
  const { step, setStep, delivery, setDelivery, resetDelivery } = checkout;
  const [outcome, setOutcome] = useState('success');
  const [receipt, setReceipt] = useState(null);
  const processingTimer = useRef(null);
  useEffect(() => () => clearTimeout(processingTimer.current), []);

  const close = () => { clearTimeout(processingTimer.current); onClose(); };
  const beginOrder = () => {
    setReceipt({ items: items.map(item => ({ ...item })), subtotal, saving, shipping, total, delivery: { ...delivery } });
    setStep(3);
    processingTimer.current = setTimeout(() => {
      if (outcome === 'failure') setStep(5);
      else { clearCart(); setStep(4); }
    }, 1200);
  };
  const summary = { items, subtotal, saving, shipping, total };

  return <Dialog drawer label="Your shopping bag and checkout" onClose={close}>
    <div className="drawer-content">
      <p className="eyebrow">Your merak moment</p>
      <h2>{['The bag.', 'Delivery details.', 'One last look.', 'Preparing your moment.', 'Beautifully chosen.', 'Let’s try that again.'][step]}</h2>
      {step <= 2 && <div className="steps" aria-label="Checkout progress">{['Bag', 'Delivery', 'Review'].map((name, index) => <span className={step === index ? 'active' : ''} key={name}>{index + 1} / {name}</span>)}</div>}

      {step === 0 && (!items.length ? <div className="empty bag-empty"><ShoppingBag size={38} /><h3>A little room for indulgence.</h3><p>Your bag is waiting for something lovely.</p><button className="button dark" onClick={() => { close(); navigate('/collection'); }}>Explore the collection <ArrowRight size={17} /></button></div> : <>
        <p className="shipping-note"><Truck size={16} />{subtotal >= 2500 ? 'Your selection includes complimentary delivery.' : `${money(2500 - subtotal)} away from complimentary delivery.`}</p>
        {items.map(item => <div className="bag-item" key={item.key}><img src={photo(item.image, 160)} srcSet={photoSrcSet(item.image, [160, 240])} sizes="80px" alt={item.name} width="80" height="100" loading="lazy" /><div><h3>{item.name}</h3><p>{item.portion} · {money(item.price)}</p><div className="quantity"><button aria-label={`Reduce ${item.name}`} onClick={() => changeQty(item.key, -1)}><Minus size={13} /></button><span>{item.qty}</span><button aria-label={`Increase ${item.name}`} onClick={() => changeQty(item.key, 1)}><Plus size={13} /></button><button className="remove" onClick={() => removeItem(item.key)}>Remove</button></div></div></div>)}
        <form className="promo" onSubmit={applyCode}><input aria-label="Offer code" placeholder="Your invitation code" value={code} onChange={event => setCode(event.target.value)} /><button>Apply</button></form>
        <p role="status" className="code-feedback">{codeError || (saving ? 'MERAK10 is active in this bag.' : '')}</p>
        <OrderSummary {...summary} />
        <button className="button dark full" onClick={() => setStep(1)}>Arrange delivery <ArrowRight size={17} /></button>
        <small className="demo-note"><ShieldCheck size={14} /> Portfolio demo. No payment will be taken.</small>
      </>)}

      {step === 1 && <form className="delivery-form" onSubmit={event => { event.preventDefault(); setStep(2); }}>
        <p className="muted">Use sample delivery details. They stay in this page and are never sent.</p>
        {[['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['address', 'Delivery address', 'text'], ['city', 'City', 'text'], ['pin', 'Postal code', 'text']].map(([field, label, type]) => <label key={field}>{label}<input required type={type} value={delivery[field]} pattern={field === 'pin' ? '[0-9]{6}' : undefined} maxLength={field === 'pin' ? 6 : 160} onChange={event => setDelivery({ ...delivery, [field]: event.target.value })} /></label>)}
        <div className="form-row"><label>Delivery date<input required type="date" min={tomorrow()} value={delivery.date} onChange={event => setDelivery({ ...delivery, date: event.target.value })} /></label><label>Preferred window<select value={delivery.slot} onChange={event => setDelivery({ ...delivery, slot: event.target.value })}><option>10:00 – 13:00</option><option>13:00 – 17:00</option><option>17:00 – 20:00</option></select></label></div>
        <label>A personal message, if you wish<textarea maxLength={240} value={delivery.note} onChange={event => setDelivery({ ...delivery, note: event.target.value })} placeholder="A little note for someone special…" /></label>
        <button className="button dark full">Review your selection <ArrowRight size={17} /></button>
        <button type="button" className="text-button" onClick={() => setStep(0)}>Back to bag</button>
      </form>}

      {step === 2 && <div className="review checkout-review">
        <OrderSummary {...summary} />
        <div className="address"><MapPin size={20} /><div><h3>{delivery.name}</h3><p>{delivery.address}, {delivery.city} {delivery.pin}</p><p>{delivery.email}</p><p>{delivery.date} · {delivery.slot}</p>{delivery.note && <p>Gift note: {delivery.note}</p>}</div></div>
        <div className="demo-payment"><div className="demo-payment-heading"><CreditCard size={20} /><div><h3>Sample payment card</h3><p>Read-only test details · no payment is processed</p></div></div><label>Card number<input value="4242 4242 4242 4242" readOnly /></label><div className="form-row"><label>Expiry<input value="12 / 34" readOnly /></label><label>Security code<input value="123" readOnly /></label></div></div>
        <fieldset className="demo-outcome"><legend>Choose a demo outcome</legend><label><input type="radio" name="demo-outcome" value="success" checked={outcome === 'success'} onChange={() => setOutcome('success')} /> Successful order</label><label><input type="radio" name="demo-outcome" value="failure" checked={outcome === 'failure'} onChange={() => setOutcome('failure')} /> Show the recovery screen</label></fieldset>
        <p className="muted">This is a simulated order. No details are sent to a bakery or payment provider.</p>
        <button className="button dark full" onClick={beginOrder}>Complete demo order <ArrowRight size={17} /></button>
        <button className="text-button" onClick={() => setStep(1)}>Edit delivery details</button>
      </div>}

      {step === 3 && <div className="checkout-state" role="status" aria-live="polite"><span className="checkout-spinner" aria-hidden="true" /><h3>Preparing your moment</h3><p>We’re putting the finishing touches on this demonstration.</p><p className="muted">No real payment or order is being processed.</p></div>}
      {step === 4 && receipt && <div className="checkout-state confirmation"><span className="confirmation-icon"><Check size={32} /></span><h3>A moment, made yours.</h3><p>Your demonstration order is complete.</p><OrderSummary {...receipt} /><p className="muted">No real order was placed or payment taken. Your delivery details were not sent.</p><button className="button dark" onClick={() => { close(); resetDelivery(); }}>Continue exploring <ArrowRight size={17} /></button></div>}
      {step === 5 && <div className="checkout-state checkout-failure" role="alert"><span className="failure-icon"><RotateCcw size={29} /></span><h3>Your bag is still here.</h3><p>This is the sample failure screen. Nothing was charged, and your selection and delivery details are intact.</p><button className="button dark" onClick={() => setStep(2)}>Review and try again <ArrowRight size={17} /></button><button className="text-button" onClick={() => setStep(0)}>Back to bag</button></div>}
    </div>
  </Dialog>;
}
