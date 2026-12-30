/** Material Symbols icon. */
export default function Icon({ name, className = '', ...rest }) {
  return <span className={`ms ${className}`.trim()} aria-hidden="true" {...rest}>{name}</span>;
}
