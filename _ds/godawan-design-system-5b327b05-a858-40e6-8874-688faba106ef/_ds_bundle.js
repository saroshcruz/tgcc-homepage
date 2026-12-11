/* @ds-bundle: {"format":4,"namespace":"GodawanDesignSystem_5b327b","components":[{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"ProductCard","sourcePath":"components/content/ProductCard.jsx"},{"name":"Quote","sourcePath":"components/content/Quote.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Ribbon","sourcePath":"components/core/Ribbon.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/content/Card.jsx":"f338c9cbf12d","components/content/ProductCard.jsx":"392aa433fb5d","components/content/Quote.jsx":"9305e57879f2","components/core/Button.jsx":"59cd6afdc7ac","components/core/Eyebrow.jsx":"8579e3c6957f","components/core/Ribbon.jsx":"51853b900aaa","components/core/Tag.jsx":"6e4eceb5044b","components/feedback/Dialog.jsx":"70d9518a2b97","components/feedback/Toast.jsx":"7d2e7e6b0e8e","components/feedback/Tooltip.jsx":"1de534008147","components/forms/Checkbox.jsx":"88485060f594","components/forms/Input.jsx":"a261b5380d60","components/forms/Radio.jsx":"89bd85578ee2","components/forms/Select.jsx":"8c3d2573eec6","components/forms/Switch.jsx":"a3a92a15642e","components/navigation/Tabs.jsx":"b93cf2cb51ae","ui_kits/website/Home.jsx":"2f11909eb4f6","ui_kits/website/Product.jsx":"f2abaa8574f7","ui_kits/website/Range.jsx":"df1db9290655","ui_kits/website/Shared.jsx":"62145adc2dc3","ui_kits/website/Story.jsx":"698f1478b03d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GodawanDesignSystem_5b327b = window.GodawanDesignSystem_5b327b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Card.jsx
try { (() => {
function Card({
  image,
  eyebrow,
  title,
  body,
  cta,
  onClick,
  tone = 'paper',
  style
}) {
  const [h, setH] = React.useState(false);
  const bg = {
    paper: 'var(--bg-surface)',
    sand: 'var(--godawan-light-sandstone)',
    ink: 'var(--godawan-ink)'
  }[tone];
  const fg = tone === 'ink' ? 'var(--godawan-cream)' : 'var(--fg-1)';
  return /*#__PURE__*/React.createElement("article", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: bg,
      color: fg,
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, image && /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      aspectRatio: '4/3',
      background: 'var(--sand-100)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: h ? 'scale(1.03)' : 'scale(1)',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 24px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.32em',
      textTransform: 'uppercase',
      color: tone === 'ink' ? 'var(--godawan-sand)' : 'var(--godawan-teal)'
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 26,
      lineHeight: 1.1,
      letterSpacing: '0.06em',
      textTransform: 'uppercase'
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: 1.6,
      color: tone === 'ink' ? 'var(--neutral-200)' : 'var(--fg-2)'
    }
  }, body), cta && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 6,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      textDecoration: 'underline',
      textUnderlineOffset: 6,
      color: h ? 'var(--godawan-rust)' : 'inherit'
    }
  }, cta)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/ProductCard.jsx
try { (() => {
function ProductCard({
  image,
  name,
  series,
  notes = [],
  abv,
  price,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 12,
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '3/4',
      background: 'var(--sand-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      outline: h ? '1px solid var(--godawan-ink)' : '1px solid transparent',
      transition: 'outline-color var(--dur-fast)'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      maxWidth: '80%',
      maxHeight: '86%',
      objectFit: 'contain',
      transform: h ? 'translateY(-4px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontSize: 11,
      letterSpacing: '.2em',
      color: 'var(--fg-muted)'
    }
  }, "BOTTLE IMAGE")), series && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.32em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)',
      marginTop: 6
    }
  }, series), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      lineHeight: 1.1
    }
  }, name), notes.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-script)',
      fontSize: 24,
      color: 'var(--fg-3)',
      lineHeight: 1.2
    }
  }, notes.join(', ')), (abv || price) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-extended)',
      fontSize: 12,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--fg-2)'
    }
  }, [abv, price].filter(Boolean).join('  ·  ')));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Quote.jsx
try { (() => {
function Quote({
  children,
  attribution,
  align = 'center',
  tone = 'paper',
  style
}) {
  const fg = tone === 'ink' ? 'var(--godawan-cream)' : tone === 'teal' ? 'var(--godawan-teal)' : 'var(--fg-1)';
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0,
      textAlign: align,
      color: fg,
      ...style
    }
  }, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-script)',
      fontSize: 'var(--text-script-lg)',
      lineHeight: 1.2,
      textWrap: 'balance'
    }
  }, children), attribution && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 20,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.32em',
      textTransform: 'uppercase',
      color: tone === 'ink' ? 'var(--godawan-sand)' : 'var(--fg-2)'
    }
  }, attribution));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Quote.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const SIZES = {
  sm: {
    padding: '9px 18px',
    fontSize: 12
  },
  md: {
    padding: '13px 28px',
    fontSize: 14
  },
  lg: {
    padding: '17px 40px',
    fontSize: 16
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  children,
  onClick,
  type = 'button',
  style
}) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  const v = {
    primary: {
      background: h ? 'var(--neutral-800)' : 'var(--godawan-ink)',
      color: 'var(--godawan-cream)',
      border: '1px solid var(--godawan-ink)'
    },
    accent: {
      background: h ? 'var(--sand-400)' : 'var(--godawan-sand)',
      color: 'var(--godawan-ink)',
      border: '1px solid transparent'
    },
    secondary: {
      background: h ? 'var(--godawan-ink)' : 'transparent',
      color: h ? 'var(--godawan-cream)' : 'var(--godawan-ink)',
      border: '1px solid var(--godawan-ink)'
    },
    ghost: {
      background: 'transparent',
      color: h ? 'var(--godawan-rust)' : 'var(--godawan-ink)',
      border: '1px solid transparent',
      textDecoration: 'underline',
      textUnderlineOffset: 6,
      paddingLeft: 0,
      paddingRight: 0
    }
  }[variant];
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false),
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      lineHeight: 1,
      borderRadius: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),transform var(--dur-fast)',
      ...SIZES[size],
      ...v,
      opacity: disabled ? 0.4 : 1,
      width: fullWidth ? '100%' : undefined,
      transform: p && !disabled ? 'translateY(1px)' : 'none',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  tone = 'default',
  rule = false,
  style
}) {
  const c = {
    teal: 'var(--godawan-teal)',
    default: 'var(--fg-3)',
    ink: 'var(--fg-1)',
    cream: 'var(--godawan-cream)',
    rust: 'var(--godawan-rust)'
  }[tone];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--tracking-eyebrow)',
      textTransform: 'uppercase',
      color: c,
      ...style
    }
  }, rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 1,
      background: 'currentColor'
    }
  }), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Ribbon.jsx
try { (() => {
function Ribbon({
  children,
  tone = 'sandstone',
  style
}) {
  const v = {
    sandstone: {
      background: 'var(--godawan-sandstone)',
      color: '#fff'
    },
    teal: {
      background: 'var(--godawan-teal)',
      color: '#fff'
    },
    ink: {
      background: 'var(--godawan-ink)',
      color: 'var(--godawan-cream)'
    }
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '6px 14px',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      lineHeight: 1.2,
      ...v,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Ribbon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Ribbon.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children,
  variant = 'outline',
  style
}) {
  const v = {
    outline: {
      border: '1px solid var(--godawan-ink)',
      color: 'var(--godawan-ink)',
      background: 'transparent'
    },
    sand: {
      border: '1px solid var(--godawan-sand)',
      background: 'var(--godawan-sand)',
      color: 'var(--godawan-ink)'
    },
    ink: {
      border: '1px solid var(--godawan-ink)',
      background: 'var(--godawan-ink)',
      color: 'var(--godawan-cream)'
    },
    soft: {
      border: '1px solid var(--sand-200)',
      background: 'var(--sand-100)',
      color: 'var(--fg-2)'
    }
  }[variant];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '5px 12px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      ...v,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open = true,
  title,
  eyebrow,
  children,
  actions,
  onClose,
  width = 520,
  style
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(29,29,27,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    role: "dialog",
    style: {
      background: 'var(--bg-page)',
      width: '100%',
      maxWidth: width,
      padding: '48px 44px 40px',
      boxShadow: 'var(--shadow-2)',
      textAlign: 'center',
      position: 'relative',
      ...style
    }
  }, onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      position: 'absolute',
      top: 14,
      right: 16,
      background: 'none',
      border: 'none',
      fontSize: 22,
      lineHeight: 1,
      cursor: 'pointer',
      color: 'var(--fg-2)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 300
    }
  }, "\xD7"), eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.32em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)',
      marginBottom: 14
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '0 0 16px',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 34,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      lineHeight: 1.05
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--fg-2)'
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'center',
      marginTop: 28,
      flexWrap: 'wrap'
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  children,
  tone = 'default',
  action,
  onAction,
  style
}) {
  const bar = {
    default: 'var(--godawan-sand)',
    success: 'var(--success)',
    danger: 'var(--danger)'
  }[tone];
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 20,
      background: 'var(--godawan-ink)',
      color: 'var(--godawan-cream)',
      padding: '14px 20px',
      borderTop: '2px solid ' + bar,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      boxShadow: 'var(--shadow-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", null, children), action && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      background: 'none',
      border: 'none',
      color: 'var(--godawan-sand)',
      cursor: 'pointer',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      padding: 0
    }
  }, action));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  children,
  placement = 'top',
  style
}) {
  const [o, setO] = React.useState(false);
  const pos = placement === 'top' ? {
    bottom: 'calc(100% + 8px)'
  } : {
    top: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setO(true),
    onMouseLeave: () => setO(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      ...pos,
      background: 'var(--godawan-ink)',
      color: 'var(--godawan-cream)',
      padding: '7px 12px',
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      lineHeight: 1.4,
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      opacity: o ? 1 : 0,
      transition: 'opacity var(--dur-fast) var(--ease-out)',
      zIndex: 10
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [c, setC] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : c;
  const t = () => {
    if (disabled) return;
    setC(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--fg-1)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      flex: 'none',
      border: '1px solid var(--godawan-ink)',
      background: on ? 'var(--godawan-ink)' : 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--dur-fast)'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 9,
      borderRight: '1.5px solid var(--godawan-cream)',
      borderBottom: '1.5px solid var(--godawan-cream)',
      transform: 'translateY(-1px) rotate(45deg)'
    }
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-condensed)',
  fontWeight: 700,
  fontSize: 12,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'var(--fg-2)',
  marginBottom: 8
};
const hintStyle = err => ({
  marginTop: 6,
  fontSize: 13,
  fontFamily: 'var(--font-sans)',
  color: err ? 'var(--danger)' : 'var(--fg-muted)'
});
function Input({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = 'text',
  hint,
  error,
  disabled = false,
  style
}) {
  const [f, setF] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, label), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value),
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '12px 0',
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid ' + (error ? 'var(--danger)' : f ? 'var(--godawan-ink)' : 'var(--neutral-300)'),
      boxShadow: f ? '0 1px 0 0 var(--godawan-ink)' : 'none',
      outline: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--fg-1)',
      opacity: disabled ? .4 : 1,
      transition: 'border-color var(--dur-fast)'
    }
  }), (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: hintStyle(!!error)
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  options = [],
  value,
  defaultValue,
  onChange,
  name,
  direction = 'column',
  style
}) {
  const [v, setV] = React.useState(defaultValue);
  const cur = value !== undefined ? value : v;
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: 'flex',
      flexDirection: direction,
      gap: direction === 'row' ? 24 : 12,
      ...style
    }
  }, options.map(o => {
    const val = typeof o === 'string' ? o : o.value,
      lab = typeof o === 'string' ? o : o.label,
      on = cur === val;
    return /*#__PURE__*/React.createElement("label", {
      key: val,
      onClick: () => {
        setV(val);
        onChange && onChange(val);
      },
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: 15,
        color: 'var(--fg-1)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 18,
        height: 18,
        borderRadius: '50%',
        border: '1px solid var(--godawan-ink)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, on && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: 'var(--godawan-ink)'
      }
    })), lab);
  }));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-condensed)',
  fontWeight: 700,
  fontSize: 12,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'var(--fg-2)',
  marginBottom: 8
};
const hintStyle = err => ({
  marginTop: 6,
  fontSize: 13,
  fontFamily: 'var(--font-sans)',
  color: err ? 'var(--danger)' : 'var(--fg-muted)'
});
function Select({
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  hint,
  error,
  disabled = false,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: labelStyle
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: value,
    defaultValue: defaultValue,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      padding: '12px 28px 12px 0',
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid ' + (error ? 'var(--danger)' : 'var(--neutral-300)'),
      borderRadius: 0,
      outline: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--fg-1)',
      opacity: disabled ? .4 : 1,
      cursor: 'pointer'
    }
  }, options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 4,
      top: '50%',
      width: 7,
      height: 7,
      borderRight: '1px solid var(--fg-1)',
      borderBottom: '1px solid var(--fg-1)',
      transform: 'translateY(-70%) rotate(45deg)',
      pointerEvents: 'none'
    }
  })), (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: hintStyle(!!error)
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [c, setC] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : c;
  const t = () => {
    if (disabled) return;
    setC(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--fg-1)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 20,
      borderRadius: 999,
      border: '1px solid var(--godawan-ink)',
      background: on ? 'var(--godawan-ink)' : 'transparent',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: on ? 19 : 3,
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: on ? 'var(--godawan-sand)' : 'var(--godawan-ink)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [v, setV] = React.useState(defaultValue ?? (tabs[0] && (tabs[0].value || tabs[0])));
  const cur = value !== undefined ? value : v;
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 32,
      borderBottom: '1px solid var(--border-1)',
      ...style
    }
  }, tabs.map(t => {
    const val = t.value || t,
      lab = t.label || t,
      on = val === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      role: "tab",
      "aria-selected": on,
      onClick: () => {
        setV(val);
        onChange && onChange(val);
      },
      style: {
        background: 'none',
        border: 'none',
        padding: '0 0 14px',
        marginBottom: -1,
        borderBottom: '2px solid ' + (on ? 'var(--godawan-ink)' : 'transparent'),
        cursor: 'pointer',
        fontFamily: 'var(--font-condensed)',
        fontWeight: 700,
        fontSize: 14,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: on ? 'var(--fg-1)' : 'var(--fg-muted)',
        transition: 'color var(--dur-fast)'
      }
    }, lab);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function Home({
  go
}) {
  const stories = [['The Land', 'Born and nurtured in Rajasthan', 'A singularly exceptional environment for growing whisky. A land of extremes.'], ['The Ingredients', 'Six-row barley', 'Slow-trickle distilled from locally sourced six-row barley. Uniquely matured at temperatures often reaching 100°F.'], ['Mark of our heritage', 'The Godawan', 'The great Indian bustard is a symbol of everything we hold dear, our legacy and our home.']];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '72px 24px 96px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(GD.Eyebrow, {
    rule: true
  }, "Artisan single malt"), /*#__PURE__*/React.createElement(Heading, {
    caps: "The Spirit of the Desert",
    script: "exquisitely crafted",
    size: 64
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 440,
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--fg-2)'
    }
  }, "We harness the heat, the rare Indian ingredients and the spirit of our land to bring you a series of exquisitely crafted artisan single malts with incredible depths of flavour."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(GD.Button, {
    onClick: () => go('range')
  }, "Discover the range"), /*#__PURE__*/React.createElement(GD.Button, {
    variant: "ghost",
    onClick: () => go('story')
  }, "Our story"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(GD.Ribbon, {
    style: {
      position: 'absolute',
      top: 0,
      right: 0
    }
  }, "The Godawan bird"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/godawan-bird-illustration.png",
    style: {
      width: '92%'
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--godawan-light-sandstone)',
      padding: '96px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    caps: "Our core stories",
    script: "made with care and purpose",
    align: "center",
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      marginTop: 56
    }
  }, stories.map(([e, t, b], i) => /*#__PURE__*/React.createElement("article", {
    key: t,
    onClick: () => go(i === 2 ? 'story' : 'range'),
    style: {
      cursor: 'pointer',
      background: 'var(--sand-50)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, i === 2 ? /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/3',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--sand-50)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-seal.png",
    style: {
      height: '78%'
    }
  })) : /*#__PURE__*/React.createElement(PhotoSlot, {
    label: i ? 'barley fields, hands' : 'dunes / sandstone arch'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 24px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(GD.Eyebrow, null, e), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 26,
      letterSpacing: '.06em',
      textTransform: 'uppercase'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--fg-2)'
    }
  }, b))))))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '120px 24px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(GD.Quote, {
    tone: "teal",
    attribution: "Serve"
  }, "Then enjoy."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 520,
      margin: '20px auto 0',
      color: 'var(--fg-2)'
    }
  }, "Serve with a dash of sparkling water and a garnish of dried orange.")), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--godawan-sandstone)',
      padding: '80px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    caps: "A nurturing spirit",
    script: "from grain to glass",
    color: "var(--godawan-ink)",
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 18,
      lineHeight: 1.6
    }
  }, "Every bottle contributes to the conservation of The Great Indian Bustard. Our distillery in Alwar is Alliance for Water Stewardship platinum accredited."), /*#__PURE__*/React.createElement(GD.Button, {
    onClick: () => go('story'),
    style: {
      alignSelf: 'flex-start'
    }
  }, "Our sustainable beliefs")))));
}
window.Home = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Product.jsx
try { (() => {
function Product({
  p,
  go
}) {
  p = p || RANGE[0];
  const [tab, setTab] = React.useState('Nose');
  const [toast, setToast] = React.useState(false);
  const notes = {
    Nose: 'Tasting note to be supplied.',
    Palate: 'Every expression is rich and smooth with notes of spice on the finish.',
    Finish: 'Signature complexity, character and smoothness.'
  };
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '48px 24px 120px'
    }
  }, /*#__PURE__*/React.createElement(GD.Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => go('range')
  }, "\u2190 The Range"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 64,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(GD.Ribbon, {
    style: {
      position: 'absolute',
      top: 0,
      right: 0,
      zIndex: 1
    }
  }, p.series.split(' · ')[0]), /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "bottle on sandstone",
    ratio: "4/5"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 22,
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement(GD.Eyebrow, null, p.series), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 64,
      letterSpacing: '.08em',
      lineHeight: 1
    }
  }, p.name.toUpperCase()), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-script)',
      fontSize: 34,
      color: 'var(--godawan-teal)'
    }
  }, "artisan single malt"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 17,
      lineHeight: 1.6,
      color: 'var(--fg-2)'
    }
  }, "Slow-trickle distilled from locally sourced six-row barley. Finished in special casks selectively curated with Indian botanicals \u2014 Jatamansi and Rasna \u2014 that curate the unique spice notes of the malt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(GD.Tag, null, "Six-row barley"), /*#__PURE__*/React.createElement(GD.Tag, null, "Jatamansi & Rasna casks"), /*#__PURE__*/React.createElement(GD.Tag, null, "Non-chill filtered"), /*#__PURE__*/React.createElement(GD.Tag, {
    variant: "ink"
  }, p.abv)), /*#__PURE__*/React.createElement(GD.Tabs, {
    tabs: ['Nose', 'Palate', 'Finish'],
    value: tab,
    onChange: setTab,
    style: {
      marginTop: 12
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      minHeight: 52,
      fontSize: 16,
      color: 'var(--fg-1)'
    }
  }, notes[tab]), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(GD.Button, {
    onClick: () => setToast(true)
  }, "Find a stockist"), /*#__PURE__*/React.createElement(GD.Tooltip, {
    content: "Matured at temperatures often reaching 100\xB0F"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      textDecoration: 'underline',
      textUnderlineOffset: 4,
      color: 'var(--fg-2)'
    }
  }, "Why the desert?"))), toast && /*#__PURE__*/React.createElement(GD.Toast, {
    action: "Close",
    onAction: () => setToast(false)
  }, "Stockist finder coming soon."))));
}
window.Product = Product;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Product.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Range.jsx
try { (() => {
const RANGE = [{
  id: '01',
  name: 'Godawan 01',
  series: 'Series 01 · Rich & Rounded',
  notes: ['dried fruit, spice'],
  abv: '46% ABV',
  color: 'var(--godawan-teal)'
}, {
  id: '02',
  name: 'Godawan 02',
  series: 'Series 02',
  notes: ['tasting notes TBC'],
  abv: '— ABV',
  color: '#EB6B2B'
}, {
  id: '03',
  name: 'Godawan 03',
  series: 'Series 03',
  notes: ['tasting notes TBC'],
  abv: '— ABV',
  color: '#E862A2'
}, {
  id: '04',
  name: 'Godawan 04',
  series: 'Series 04',
  notes: ['tasting notes TBC'],
  abv: '— ABV',
  color: '#1689B9'
}];
function Range({
  go,
  setProduct
}) {
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '72px 24px 120px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 24,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    caps: "The Range",
    script: "incredible depths of flavour",
    size: 56
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 400,
      color: 'var(--fg-2)'
    }
  }, "Each series is embedded with its own distinct flavour notes created through finishing in different casks and rare Indian botanicals.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24
    }
  }, RANGE.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      borderTop: '3px solid ' + p.color,
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(GD.ProductCard, {
    name: p.name,
    series: p.series,
    notes: p.notes,
    abv: p.abv,
    onClick: () => {
      setProduct(p);
      go('product');
    }
  })))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 48,
      fontSize: 13,
      color: 'var(--fg-3)'
    }
  }, "Series names, ABVs and tasting notes for 02\u201304 are placeholders \u2014 not supplied in the sources."));
}
Object.assign(window, {
  Range,
  RANGE
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Range.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shared.jsx
try { (() => {
const GD = window.GodawanDesignSystem_5b327b;
function Heading({
  caps,
  script,
  align = 'left',
  color = 'var(--godawan-teal)',
  size = 52
}) {
  return /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      textAlign: align,
      color,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, caps, script && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-script)',
      fontWeight: 400,
      textTransform: 'none',
      letterSpacing: 0,
      fontSize: size * 0.95,
      lineHeight: 1.1,
      marginTop: 4
    }
  }, script));
}
function PhotoSlot({
  label,
  ratio = '4/3',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: 'var(--godawan-light-sandstone)',
      outline: '1px solid var(--neutral-200)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'flex-start',
      padding: 12,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 10,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)'
    }
  }, "Photo \xB7 ", label));
}
function Header({
  page,
  go
}) {
  const items = [['home', 'Home'], ['range', 'The Range'], ['story', 'Our Story']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'var(--paper)',
      borderBottom: '1px solid var(--neutral-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '14px 24px',
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28
    }
  }, items.map(([k, l]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    onClick: () => go(k),
    style: {
      cursor: 'pointer',
      textDecoration: 'none',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: page === k ? 'var(--godawan-teal)' : 'var(--fg-1)',
      borderBottom: '1px solid ' + (page === k ? 'var(--godawan-teal)' : 'transparent'),
      paddingBottom: 4
    }
  }, l))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-wordmark.png",
    alt: "Godawan",
    onClick: () => go('home'),
    style: {
      height: 44,
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(GD.Button, {
    size: "sm",
    variant: "secondary"
  }, "Find a stockist"))));
}
function Footer({
  go
}) {
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--godawan-ink)',
      color: 'var(--godawan-cream)',
      marginTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '72px 24px 40px',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 28,
      letterSpacing: '.1em'
    }
  }, "THE SPIRIT OF THE DESERT"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-script)',
      fontSize: 30,
      color: 'var(--godawan-sandstone)',
      marginTop: 4
    }
  }, "born and nurtured in Rajasthan")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, [['range', 'The Range'], ['story', 'Our Story'], ['home', 'Sustainability']].map(([k, l]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    onClick: () => go(k),
    style: {
      cursor: 'pointer',
      color: 'var(--godawan-cream)',
      textDecoration: 'none',
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: '.2em',
      textTransform: 'uppercase'
    }
  }, l))), /*#__PURE__*/React.createElement("div", null, sent ? /*#__PURE__*/React.createElement(GD.Toast, {
    tone: "success"
  }, "You are now subscribed.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '.32em',
      color: 'var(--godawan-sandstone)'
    }
  }, "NEW RELEASES"), /*#__PURE__*/React.createElement("input", {
    placeholder: "Email address",
    style: {
      background: 'transparent',
      border: 'none',
      borderBottom: '1px solid var(--neutral-500)',
      padding: '10px 0',
      color: 'var(--godawan-cream)',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement(GD.Button, {
    variant: "accent",
    size: "sm",
    onClick: () => setSent(true),
    style: {
      alignSelf: 'flex-start'
    }
  }, "Subscribe")))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '20px 24px 32px',
      borderTop: '1px solid #3A3936',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      color: 'var(--neutral-400)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Please enjoy Godawan responsibly."), /*#__PURE__*/React.createElement("span", null, "Matured in our distilleries in Alwar, Rajasthan")));
}
Object.assign(window, {
  GD,
  Heading,
  PhotoSlot,
  Header,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shared.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Story.jsx
try { (() => {
function Story() {
  const pillars = [['The Spirit', 'A nurturing spirit that has lasted centuries', 'Proud stewards of the arts and crafts of Rajasthan.'], ['The Land', 'Beautiful, barren Rajasthan', 'Imposing yet bountiful for those who seek it.'], ['Our Difference', 'Pushing the boundaries of the malt-making craft', 'Every part of our process is infused with imagination.'], ['Our Sustainable Beliefs', 'We embody that harmony from grain to glass', 'We work with local communities to revive rare handicrafts like Kavad, the unique storytelling box of Rajasthan.']];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '72px 24px',
      display: 'grid',
      gridTemplateColumns: '5fr 7fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--godawan-light-sandstone)',
      padding: '48px 36px'
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    caps: "Our design",
    script: "principles",
    size: 48
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "artisan",
    ratio: "3/4"
  }), /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "sandstone arch",
    ratio: "3/4"
  }), /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "glass in sunlight",
    ratio: "3/4"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '24px 24px 120px'
    }
  }, pillars.map(([e, t, b], i) => /*#__PURE__*/React.createElement("div", {
    key: e,
    style: {
      display: 'grid',
      gridTemplateColumns: '240px 1fr 1fr',
      gap: 40,
      padding: '36px 0',
      borderTop: '1px solid var(--neutral-200)',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement(GD.Eyebrow, {
    tone: "default"
  }, e), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-condensed)',
      fontWeight: 700,
      fontSize: 30,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      lineHeight: 1.05
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--fg-2)',
      fontSize: 16,
      lineHeight: 1.6
    }
  }, b)))));
}
window.Story = Story;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Story.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Ribbon = __ds_scope.Ribbon;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
