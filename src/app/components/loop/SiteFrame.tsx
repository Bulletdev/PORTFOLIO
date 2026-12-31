// Moldura de 10px na viewport + barra de progresso de scroll (CSS puro).
// Detalhe "premium" direto do LOOP (--frame bars) e do OFJAAAH (page-progress).
export default function SiteFrame() {
  return (
    <>
      <div className="page-progress" aria-hidden="true" />
      <div className="site-frame site-frame--top" aria-hidden="true" />
      <div className="site-frame site-frame--left" aria-hidden="true" />
      <div className="site-frame site-frame--right" aria-hidden="true" />
      <div className="site-frame site-frame--bottom" aria-hidden="true" />
    </>
  );
}
