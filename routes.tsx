import { RouteObject } from 'react-router';
import 'react';
import HomePage from './pages/index';
import ServicesPage from './pages/services';
import AboutPage from './pages/about';
import RenalWellnessPage from './pages/renal-wellness';
import ContactPage from './pages/contact';
import AppointmentsPage from './pages/appointments';
import InsurancePage from './pages/insurance';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = /* Airo standalone 404 */ ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/services',
    element: <ServicesPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/renal-wellness',
    element: <RenalWellnessPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/appointments',
    element: <AppointmentsPage />,
  },
  {
    path: '/insurance',
    element: <InsurancePage />,
  },
  {
    id: 'airo-not-found',
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/services' | '/about' | '/renal-wellness';

export type Params = Record<string, string | undefined>;
