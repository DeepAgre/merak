import { useState } from 'react';
import { tomorrow } from '../lib/format';

const emptyDelivery = () => ({ name: '', email: '', address: '', city: 'Mumbai', pin: '', date: tomorrow(), slot: '10:00 – 13:00', note: '' });

export default function useCheckout() {
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState(emptyDelivery);

  const resetDelivery = () => setDelivery(emptyDelivery());

  return { step, setStep, delivery, setDelivery, resetDelivery };
}
