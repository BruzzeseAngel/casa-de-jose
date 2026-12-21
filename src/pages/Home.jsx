import { Story, FAQ } from "../components/HostalGuide";
import { traducirTexto } from '../lib/contentTranslations';
import { useEffect, useState } from 'react';

import { useLanguage } from '../context/LanguageContext';
import { obtenerHabitaciones, obtenerTarifas, obtenerServicios, obtenerConfiguracionPortada } from '../lib/data';
import StaySearch from '../components/StaySearch';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Visit, { GuestMedia } from '../components/Visit';
import RoomCard from '../components/RoomCard';
import PhotoGallery from '../components/PhotoGallery';
// Portada pública: reúne catálogo, servicios y fotografías de espacios comunes.
export default function Home() {
  const { hash } = useLocation();
  return hash === '#ubicacion' ? <Navigate to="/ubicacion" replace /> : <Landing />;
}

function Landing() {
  const { t, lang } = useLanguage();
  const [rooms, setRooms] = useState([]), [tarifas, setTarifas] = useState({}), [services, setServices] = useState([]);
  const [portada, setPortada] = useState({ fotos: [], incluirFotosServicios: false }), [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const r = (await obtenerHabitaciones()).slice(0, 3);
        if (active) setRooms(r);
        const rates = await Promise.all(r.map(h => obtenerTarifas(h.id)));
        if (active) {

          setTarifas(Object.fromEntries(r.map((h, i) => [h.id, rates[i]])));
        }
      }
      catch {
        if (active)
          setError(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);
  // La portada usa exclusivamente fotografías de instalaciones o espacios comunes.
  useEffect(() => {
    let active = true;
    const failed = () => { if (active) setError(true); };
    obtenerConfiguracionPortada().then(config => {
      if (active) setPortada(config);
    }).catch(failed);
    obtenerServicios().then(items => {
      if (active) setServices(items);
    }).catch(failed);
    return () => {
      active = false;
    };
  }, []);
  // El árbol identifica al hostal. Las fotos administrables completan la galería.
  // Opcionalmente se agregan fotos de servicios ACTIVOS marcados para portada.
  // No leemos fotos de habitaciones ni de servicios ocultos.
  const heroPhotos = ['/arbol.webp', ...(portada.fotos?.length ? portada.fotos : [import.meta.env.VITE_HERO_IMAGE_URL]),
  ...(portada.incluirFotosServicios !== false ? services.filter(s => s.activo && s.mostrarPortada === true)
    .flatMap(s => (Array.isArray(s.fotos) ? s.fotos : []).filter(Boolean)) : [])].filter(Boolean).slice(0, 12);
  return <>
    <section className="desert">
      <PhotoGallery priority fotos={heroPhotos} alt={t('homePhotos')} className="panorama"
        placeholder={<div className="landscape" />} />
      <div className="container intro">
        <p className="overline">{t('eyebrow')}</p>
        <h1>La Casa de José</h1>
        <p>{t('tagline')}</p>
        <Link className="btn outline-white" to="/habitaciones">{t('explore')} →</Link>
      </div>
    </section>
    <StaySearch />
    <section className="container section">
      <div className="section-heading">
        <div>
          <p className="overline">LA CASA DE JOSÉ</p>
          <h2>{t('rooms')}</h2>

        </div>
        <Link to="/habitaciones" className="text-link">{t('viewRoom')} →</Link>
      </div>
      {error && <p className="notice error" role="alert">{t('errorGeneric')}</p>}
      <div className="room-grid">
        {rooms.map(h => <RoomCard key={h.id} habitacion={h} tarifas={tarifas[h.id]} />)}
      </div>
    </section>
    <section className="amenities">
      <div className="container teaser-grid">
        <div>
          <p className="overline">LA CASA DE JOSÉ</p>
          <h2>{t('serviceSection')}</h2>
          <p>{t('serviceSub')}</p>
          <Link to="/servicios" className="btn outline-white">{t('discover')} →</Link>
        </div>
        <ul>{services.filter(s => s.activo).slice(0, 6).map(s =>
          <li key={s.id}>{traducirTexto(s.nombre, lang)}</li>)}</ul>
      </div>
    </section>
    <Story />
    <GuestMedia />
    <FAQ />
    <Visit />
    <div className="container"><p className="notice soft">{t('availability')}</p></div>
  </>;
}
