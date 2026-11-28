import type { ReactNode } from 'react';

interface CompositionPanelProps {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode; 
}

export function CompositionPanel({
  header,
  children,
  footer,
}: CompositionPanelProps) {
  return (
    <section className="panel">
      <header className="panel-header">{header}</header>
      <div className="panel-body">{children}</div>
      {footer ? <footer className="panel-footer">{footer}</footer> : null}
    </section>
  );
}