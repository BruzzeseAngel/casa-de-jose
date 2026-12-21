import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { hoyChile } from '../lib/quote.mjs';
import { useLanguage } from '../context/LanguageContext';

function offset(day, nights) {
  const date = new Date(day + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + nights);
  return date.toISOString().slice(0, 10);
}

export default function StaySearch() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const today = hoyChile();
  const [arrival, setArrival] = useState(today);
  const [departure, setDeparture] = useState(offset(today, 1));
  return <form className="stay-search container" action="/cotizar" onSubmit={event => {
    event.preventDefault();
    navigate('/cotizar?' + new URLSearchParams(new FormData(event.currentTarget)));
  }}>
    <label>{t('checkin')}
      <input required name="entrada" type="date" min={today} value={arrival} onChange={event => {
        const day = event.target.value;
        setArrival(day);
        if (day && (departure <= day || departure > offset(day, 60))) setDeparture(offset(day, 1));
      }} />
    </label>
    <label>{t('checkout')}
      <input required name="salida" type="date" min={offset(arrival || today, 1)} max={offset(arrival || today, 60)}
        value={departure} onChange={event => setDeparture(event.target.value)} />
    </label>
    <label>{t('guests')}
      <input required name="huespedes" type="number" min="1" max="100" defaultValue="2" />
    </label>
    <button className="btn primary">{t('quoteNow')} →</button>
  </form>;
}
