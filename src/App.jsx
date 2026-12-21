import Visit from './components/Visit';
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
const Rooms = lazy(() => import('./pages/Rooms'));
const RoomDetail = lazy(() => import('./pages/RoomDetail'));
const Services = lazy(() => import('./pages/Services'));
const Quote = lazy(() => import('./pages/Quote'));
const Access = lazy(() => import('./pages/Access'));
const MyRequests = lazy(() => import('./pages/MyRequests'));
const Admin = lazy(() => import('./pages/Admin'));
// React Router organiza la navegación pública y privada en un único mapa de rutas.
// ProtectedRoute controla el acceso visual; Firebase autoriza las operaciones sobre datos.
export default function App() {
  return <Suspense fallback={<progress />}><Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="habitaciones" element={<Rooms />} />
      <Route path="habitaciones/:id" element={<RoomDetail />} />
      <Route path="servicios" element={<Services />} />
      <Route path="ubicacion" element={<Visit standalone />} />
      <Route path="cotizar" element={<Quote />} />
      <Route path="acceso" element={<Access />} />
      <Route path="mis-solicitudes" element={<ProtectedRoute>
        <MyRequests />
      </ProtectedRoute>} />
      <Route path="admin" element={<ProtectedRoute soloAdmin>
        <Admin />
      </ProtectedRoute>} />
      <Route path="*" element={<main className="container section">
        <h1>Página no encontrada</h1>
      </main>} />
    </Route>
  </Routes></Suspense>;
}
