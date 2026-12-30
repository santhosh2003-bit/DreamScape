import { Outlet } from 'react-router-dom';
import { SiteProvider } from '../context/SiteContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SiteLayout() {
  return (
    <SiteProvider>
      <Header />
      <Outlet />
      <Footer />
    </SiteProvider>
  );
}
