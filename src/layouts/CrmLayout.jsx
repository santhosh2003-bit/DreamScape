import { Outlet } from 'react-router-dom';
import { SiteProvider } from '../context/SiteContext';

/** The CRM shares the site's styles and data but has its own navigation. */
export default function CrmLayout() {
  return (
    <SiteProvider>
      <Outlet />
    </SiteProvider>
  );
}
