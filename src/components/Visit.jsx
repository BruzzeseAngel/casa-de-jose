import { useEffect, useRef, useState } from 'react';
import { DEMO } from '../lib/firebase';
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

// Carga la ficha una vez al acercarse a las reseñas, sin bloquear la portada.
export function GuestMedia() {
  const { t } = useLanguage();
  const [status, setStatus] = useState('idle');
  const panel = useRef(null);
  useEffect(() => {
    if (!key) return;
    const node = panel.current;
    let active = true, timer, observer;
    function fail() {
      if (!active) return;
      active = false;
      clearTimeout(timer);
      node.replaceChildren();
      setStatus('error');
    }
    function start() {
      observer?.disconnect();
      setStatus('loading');
      timer = setTimeout(fail, 15000);
      loadPlaces().then(() => {
        if (!active) return;
        const details = document.createElement('gmp-place-details');
        details.addEventListener('gmp-load', () => {
          clearTimeout(timer);
          if (active) setStatus('ready');
        });
        details.addEventListener('gmp-error', fail);
        const request = document.createElement('gmp-place-details-place-request');
        request.setAttribute('place', placeId);
        details.append(request);
        for (const part of ['name', 'rating', 'media', 'attribution', 'reviews']) {
          const element = document.createElement('gmp-place-' + part);
          if (part === 'media') element.setAttribute('lightbox-preferred', '');
          details.append(element);
        }
        node.replaceChildren(details);
      }).catch(fail);
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (active && entries.some(entry => entry.isIntersecting)) start();
      }, {rootMargin: '350px'});
      observer.observe(node);
    } else start();
    return () => {
      active = false;
      observer?.disconnect();
      clearTimeout(timer);
      node.replaceChildren();
    };
  }, []);
  if ((!key || status === 'error') && !DEMO) return null;
  return <section className="container section guest-media">
    <div>
      <p className="overline">Google Maps</p>
      <h2>{t('guestReviews')}</h2>
    </div>
    <div>
      {!key && <p className="notice soft">{t('reviewPreview')}</p>}
      {status === 'loading' && <p role="status">{t('loading')}</p>}
      {status === 'error' && <p role="alert">{t('errorGeneric')}</p>}
      <div ref={panel} className="review-panel" />
    </div>
  </section>;
}

export default function Visit({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';
  const { t } = useLanguage();
  return <section className="container section visit" id="ubicacion">
    <div>
      <p className="overline">San Pedro de Atacama</p>
      <Heading>{t('location')}</Heading>
      <p>{address}</p>
      <a className="btn primary" href={`${maps}/dir/?api=1&destination=${query}&destination_place_id=${placeId}`} {...external}>{t('directions')} ↗</a>
      <SocialLinks />
    </div>
    <iframe title={address} loading={standalone ? "eager" : "lazy"} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
      src={`${maps}?q=${query}&z=16&output=embed`} />
  </section>;
}
