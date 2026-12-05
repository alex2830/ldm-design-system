/* LDM Design System — React components. Pair with ldm.css (tokens + components).
   Class names match components/components.css exactly. */
import React, { useState } from "react";

export function Button({ variant = "primary", size, block, ...props }) {
  const cls = ["btn", `btn--${variant}`, size && `btn--${size}`, block && "btn--block"]
    .filter(Boolean).join(" ");
  return <button className={cls} {...props} />;
}

export function Nav({ dark, links = [], children }) {
  return (
    <nav className={"nav" + (dark ? " nav--dark" : "")}>
      <a className="nav__brand" href="#">{children}</a>
      <ul className="nav__links">
        {links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
      </ul>
    </nav>
  );
}

export function Tabs({ tabs, initial = 0 }) {
  const [active, setActive] = useState(initial);
  return (
    <div>
      <div className="tabs" role="tablist">
        {tabs.map((t, i) => (
          <button key={t.label} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tabs[active].content}</div>
    </div>
  );
}

export function PricingCard({ name, blurb, price, features, featured, flag, cta = "Pay" }) {
  return (
    <article className={"price-card" + (featured ? " price-card--featured" : "")}>
      {flag && <div className="price-card__flag">{flag}</div>}
      <h3>{name}</h3>
      <p className="price-card__for">{blurb}</p>
      <div className="price-card__amount">${price}</div>
      <button className="btn btn--accent btn--block">{cta}</button>
      <ul>{features.map((f) => <li key={f}>{f}</li>)}</ul>
    </article>
  );
}

export function Field({ label, hint, error, id, ...inputProps }) {
  return (
    <div className={"field" + (error ? " field--error" : "")}>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-invalid={!!error} {...inputProps} />
      {(hint || error) && <div className="field__hint">{error || hint}</div>}
    </div>
  );
}

export function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div className="acc__item" key={it.q} data-open={i === open}>
          <button className="acc__btn" aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}>
            {it.q}
          </button>
          <div className="acc__panel">{it.a}</div>
        </div>
      ))}
    </div>
  );
}

export function Modal({ open, onClose, title, children, actions }) {
  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={title} style={{ display: "block", position: "fixed", inset: 0, margin: "auto", height: "fit-content", zIndex: 50 }}>
      <div className="modal__body"><h3>{title}</h3>{children}</div>
      <div className="modal__actions">
        {actions || <button className="btn btn--primary" onClick={onClose}>OK</button>}
      </div>
    </div>
  );
}

export function Toast({ children }) {
  return <div className="toast" role="status">{children}</div>;
}

export function Steps({ steps }) {
  return (
    <div className="steps">
      {steps.map((s) => (
        <div className="step" key={s.title}><h4>{s.title}</h4><p>{s.text}</p></div>
      ))}
    </div>
  );
}
