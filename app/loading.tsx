export default function Loading() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader__mascot" aria-hidden="true">
        <span className="page-loader__hair">〰〰</span>
        <span className="page-loader__face">LB</span>
      </div>
      <div>
        <strong>Preparing the chaos</strong>
        <span className="page-loader__dots"><i /><i /><i /></span>
      </div>
      <span className="sr-only">Loading page</span>
    </div>
  );
}
