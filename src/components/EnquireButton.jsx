import { useSite } from '../context/SiteContext';

/** Button that opens the free-counselling enquiry modal, pre-filled with the given details. */
export default function EnquireButton({ country, topic, title, level, onClick, children, ...rest }) {
  const { openEnquiry } = useSite();
  return (
    <button
      type="button"
      {...rest}
      onClick={() => {
        onClick?.();
        openEnquiry({ country, topic, title, level });
      }}
    >
      {children}
    </button>
  );
}
