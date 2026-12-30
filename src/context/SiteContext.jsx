import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import siteCss from '../styles/styles.css?inline';
import EnquiryModal from '../components/EnquiryModal';
import Toasts from '../components/Toasts';
import { useStoredState } from '../lib/useStoredState';

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

let toastId = 0;

/** Styles, toasts, saved leads and the enquiry modal shared by the main website, portal and CRM. */
export function SiteProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [leads, setLeads] = useStoredState('ds-leads', []);
  const [enquiry, setEnquiry] = useState({ open: false, id: 0 });

  const toast = useCallback((message, icon = 'check_circle') => {
    setToasts((list) => [...list, { id: ++toastId, message, icon }]);
  }, []);
  const removeToast = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  // Enquiries are kept in this browser and show up in the CRM.
  const saveLead = useCallback((data) => {
    const lead = {
      ...data,
      ref: 'DS-' + Math.random().toString(36).slice(2, 7).toUpperCase(),
      date: new Date().toISOString(),
      source: data.source || 'Website',
      stage: 'New',
    };
    setLeads((list) => [lead, ...list]);
    return lead;
  }, [setLeads]);

  const openEnquiry = useCallback((opts = {}) => setEnquiry((e) => ({ ...opts, open: true, id: e.id + 1 })), []);
  const closeEnquiry = useCallback(() => setEnquiry((e) => ({ ...e, open: false })), []);

  const value = useMemo(() => ({ toast, leads, saveLead, openEnquiry }), [toast, leads, saveLead, openEnquiry]);

  return (
    <SiteContext value={value}>
      <style>{siteCss}</style>
      <meta name="theme-color" content="#0f1f3d" />
      {children}
      <EnquiryModal enquiry={enquiry} onClose={closeEnquiry} />
      <Toasts toasts={toasts} onDone={removeToast} />
    </SiteContext>
  );
}
