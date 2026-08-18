// Reusable button that renders as a real <button> or an <a> when `href` is given.
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon: IconComponent,
  iconPosition = 'right',
  className = '',
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();
  const content = (
    <>
      {IconComponent && iconPosition === 'left' && <IconComponent size={18} aria-hidden="true" />}
      <span>{children}</span>
      {IconComponent && iconPosition === 'right' && <IconComponent size={18} aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={rest.type || 'button'} {...rest}>
      {content}
    </button>
  );
}

export default Button;
