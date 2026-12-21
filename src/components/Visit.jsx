import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const placeId = 'ChIJuZ-nlVR0qZYRfRr7RRI0yxU';
const address = 'Los Algarrobos 220, San Pedro de Atacama, Chile';
const query = encodeURIComponent('Hostal boutique Casa de José, ' + address);
const maps = 'https://www.google.com/maps';
const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
const whatsapp = (import.meta.env.VITE_WHATSAPP ?? '56997949946').replace(/\D/g, '');
const instagram = (import.meta.env.VITE_INSTAGRAM ?? 'casadejoseatacama').trim().replace(/^@/, '');
const external = { target: '_blank', rel: 'noopener noreferrer' };

export function SocialLinks() {
  return <div className="social">
    {/^\d{8,15}$/.test(whatsapp || '') && <a href={`https://wa.me/${whatsapp}`} {...external}>
      <svg viewBox="0 0 24 24"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path d="M8 7q0 7 9 10l1-3-3-1-1 1-4-4 1-1-1-3z"/></svg> WhatsApp</a>}
    {/^[\w.]{1,30}$/.test(instagram || '') && <a href={`https://www.instagram.com/${instagram}/`} {...external}>
      <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="5"/><circle cx="18" cy="6" r=".7"/></svg> Instagram</a>}
  </div>;
}

let places;
function loadPlaces() {
  if (!places) places = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&libraries=places&loading=async&callback=initJosePlaces`;
    window.initJosePlaces = () => window.google.maps.importLibrary('places').then(resolve, reject);
    script.onerror = reject;
    document.head.append(script);
  });
  return places;
}

// Google gestiona el contenido y los créditos. Sólo se consulta al abrir la ficha.
function GuestMedia() {
  const { t } = useLanguage();
  const [status, setStatus] = useState('idle');
  const panel = useRef(null);
  useEffect(() => {
    if (status !== 'loading') return;
    let active = true;
    const node = panel.current;
    const fail = () => active && setStatus('error');
    const timer = setTimeout(fail, 15000);
    loadPlaces().then(() => {
      if (!active) return;
      const details = document.createElement('gmp-place-details');
      details.addEventListener('gmp-load', () => active && setStatus('ready'));
      details.addEventListener('gmp-error', fail);
      const request = document.createElement('gmp-place-details-place-request');
      request.setAttribute('place', placeId);
      details.append(request, document.createElement('gmp-place-all-content'));
      node.replaceChildren(details);
    }).catch(fail);
    return () => { active = false; clearTimeout(timer); };
  }, [status]);
  return <>
    {key && status === 'idle' && <button className="btn secondary" onClick={() => setStatus('loading')}>{t('media')}</button>}
    {status === 'loading' && <p role="status">{t('loading')}</p>}
    {status === 'error' && <p role="alert">{t('errorGeneric')}</p>}
    <div ref={panel} hidden={status === 'error'} />
    <a className="text-link" href={`${maps}/search/?api=1&query=${query}&query_place_id=${placeId}`} {...external}>
      {key ? 'Google Maps' : t('media') + ' · Google Maps'} ↗
    </a>
  </>;
}

export default function Visit() {
  const { t } = useLanguage();
  return <section className="container section visit" id="ubicacion">
    <div>
      <p className="overline">San Pedro de Atacama</p>
      <h2>{t('location')}</h2>
      <p>{address}</p>
      <a className="btn primary" href={`${maps}/dir/?api=1&destination=${query}&destination_place_id=${placeId}`} {...external}>{t('directions')} ↗</a>
      <SocialLinks />
      <GuestMedia />
    </div>
    <iframe title={address} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
      src={`${maps}?q=${query}&z=16&output=embed`} />
  </section>;
}
