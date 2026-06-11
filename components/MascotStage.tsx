export function MascotStage() {
  return (
    <div className="mascot-stage" aria-label="Animated illustration of Big Boris and Little Boris">
      <div className="mascot-stage__sun" />
      <p className="mascot-stage__label mascot-stage__label--big">BIG</p>
      <p className="mascot-stage__label mascot-stage__label--little">little</p>
      <div className="mascot mascot--big" aria-hidden="true">
        <span className="mascot__hair mascot__hair--one" />
        <span className="mascot__hair mascot__hair--two" />
        <span className="mascot__hair mascot__hair--three" />
        <span className="mascot__head"><i className="mascot__eye mascot__eye--left" /><i className="mascot__eye mascot__eye--right" /><i className="mascot__smile" /></span>
        <span className="mascot__body"><i className="mascot__tie" /></span>
      </div>
      <div className="mascot mascot--little" aria-hidden="true">
        <span className="mascot__hair mascot__hair--one" />
        <span className="mascot__hair mascot__hair--two" />
        <span className="mascot__hair mascot__hair--three" />
        <span className="mascot__head"><i className="mascot__eye mascot__eye--left" /><i className="mascot__eye mascot__eye--right" /><i className="mascot__smile" /></span>
        <span className="mascot__body"><i className="mascot__tie" /></span>
      </div>
      <div className="speech-bubble">Crikey, I&apos;ve been miniaturised.</div>
      <div className="mascot-stage__ticker">LIVE-ish • TEA READY • HAIR UNCOOPERATIVE •</div>
    </div>
  );
}
