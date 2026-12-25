import { ArrowRight, Check, MapPin, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import Dialog from './Dialog';
import { useRouter } from '../lib/router-context';
import { photo } from '../lib/media';
import { money, tomorrow } from '../lib/format';

export default function BagDrawer({ onClose, cart, checkout }) {
  const { navigate } = useRouter();
  const { cart: items, subtotal, saving, shipping, total, code, setCode, codeError, applyCode, changeQty, removeItem, clearCart } = cart;
  const { step, setStep, delivery, setDelivery, resetDelivery } = checkout;

  return (
    <Dialog drawer label="Your shopping bag and checkout" onClose={onClose}>
      <div className="drawer-content">
        <p className="eyebrow">Your merak moment</p>
        <h2>{['The bag.', 'Delivery details.', 'One last look.', 'Beautifully chosen.'][step]}</h2>
        {step < 3 && <div className="steps">{['Bag', 'Delivery', 'Review'].map((s, i) => <span className={step === i ? 'active' : ''} key={s}>{i + 1} / {s}</span>)}</div>}
        {step === 0 && (
          <>
            {!items.length ? (
              <div className="empty">
                <ShoppingBag size={35} />
                <h3>A little room for indulgence.</h3>
                <p>Your bag is waiting for something lovely.</p>
                <button className="button dark" onClick={() => { onClose(); navigate('/collection'); }}>Explore the collection <ArrowRight size={17} /></button>
              </div>
            ) : (
              <>
                <p className="shipping-note"><Truck size={16} />{subtotal >= 2500 ? 'Your selection includes complimentary delivery.' : `${money(2500 - subtotal)} away from complimentary delivery.`}</p>
                {items.map((i) => (
                  <div className="bag-item" key={i.key}>
                    <img src={photo(i.image, 250)} alt={i.name} />
                    <div>
                      <h3>{i.name}</h3>
                      <p>{i.portion} · {money(i.price)}</p>
                      <div className="quantity">
                        <button aria-label={`Reduce ${i.name}`} onClick={() => changeQty(i.key, -1)}><Minus size={13} /></button>
                        <span>{i.qty}</span>
                        <button aria-label={`Increase ${i.name}`} onClick={() => changeQty(i.key, 1)}><Plus size={13} /></button>
                        <button className="remove" onClick={() => removeItem(i.key)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
                <form className="promo" onSubmit={applyCode}>
                  <input aria-label="Offer code" placeholder="Your invitation code" value={code} onChange={(e) => setCode(e.target.value)} />
                  <button>Apply</button>
                </form>
                <p role="status" className="code-feedback">{codeError}</p>
                <div className="totals">
                  <p><span>Subtotal</span>{money(subtotal)}</p>
                  {saving > 0 && <p><span>Welcome benefit · 10%</span>−{money(saving)}</p>}
                  <p><span>Delivery</span>{shipping ? money(shipping) : 'Complimentary'}</p>
                  <strong><span>Total</span>{money(total)}</strong>
                </div>
                <button className="button dark full" onClick={() => setStep(1)}>Arrange delivery <ArrowRight size={17} /></button>
                <small className="demo-note"><ShieldCheck size={14} /> Portfolio demo. No payment will be taken.</small>
              </>
            )}
          </>
        )}
        {step === 1 && (
          <form className="delivery-form" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <p className="muted">Try the delivery experience with sample details. This information stays in this page and is never sent.</p>
            {[['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['address', 'Delivery address', 'text'], ['city', 'City', 'text'], ['pin', 'Postal code', 'text']].map(([field, label, type]) => (
              <label key={field}>{label}<input required type={type} value={delivery[field]} pattern={field === 'pin' ? '[0-9]{6}' : undefined} maxLength={field === 'pin' ? 6 : 160} onChange={(e) => setDelivery({ ...delivery, [field]: e.target.value })} /></label>
            ))}
            <div className="form-row">
              <label>Delivery date<input required type="date" min={tomorrow()} value={delivery.date} onChange={(e) => setDelivery({ ...delivery, date: e.target.value })} /></label>
              <label>Preferred window<select value={delivery.slot} onChange={(e) => setDelivery({ ...delivery, slot: e.target.value })}><option>10:00 – 13:00</option><option>13:00 – 17:00</option><option>17:00 – 20:00</option></select></label>
            </div>
            <label>A personal message, if you wish<textarea maxLength={240} value={delivery.note} onChange={(e) => setDelivery({ ...delivery, note: e.target.value })} placeholder="A little note for someone special…" /></label>
            <button className="button dark full">Review your selection <ArrowRight size={17} /></button>
            <button type="button" className="text-button" onClick={() => setStep(0)}>Back to bag</button>
          </form>
        )}
        {step === 2 && (
          <div className="review">
            <p className="eyebrow">Your selection</p>
            {items.map((i) => <p className="review-line" key={i.key}><span>{i.qty} × {i.name}<small>{i.portion}</small></span>{money(i.price * i.qty)}</p>)}
            <div className="address"><MapPin size={20} /><div><h3>{delivery.name}</h3><p>{delivery.address}, {delivery.city} {delivery.pin}</p><p>{delivery.email}</p><p>{delivery.date} · {delivery.slot}</p>{delivery.note && <p>Gift note: {delivery.note}</p>}</div></div>
            <div className="totals"><p><span>Delivery</span>{shipping ? money(shipping) : 'Complimentary'}</p>{saving > 0 && <p><span>Welcome benefit</span>−{money(saving)}</p>}<strong><span>Total</span>{money(total)}</strong></div>
            <p className="muted">This completes a simulated order. Nothing is sent to a bakery and no payment is collected.</p>
            <button className="button dark full" onClick={() => { setStep(3); clearCart(); }}>Complete demo order <Check size={17} /></button>
            <button className="text-button" onClick={() => setStep(1)}>Edit delivery details</button>
          </div>
        )}
        {step === 3 && (
          <div className="confirmation">
            <span className="confirmation-icon"><Check size={32} /></span>
            <h3>A moment, made yours.</h3>
            <p>Your demonstration order is complete. Thank you for exploring the merak experience.</p>
            <p className="muted">No real order was placed or payment taken. Your delivery details have not been sent.</p>
            <button className="button dark" onClick={() => { onClose(); resetDelivery(); }}>Continue exploring <ArrowRight size={17} /></button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
