import { buildAmzUrl } from '../data';

const MODAL_CONTENT = {
  about: { title: "About Us", body: "<p>Gift Radar is a premium recommendation engine built to help you find the perfect gift with zero guesswork.</p>" },
  contact: { title: "Contact", body: "<p>Email us at <a href='mailto:support@giftradar.com'>support@giftradar.com</a></p>" },
  privacy: { title: "Privacy Policy", body: "<p>We do not store your data. All calculations happen locally in your browser.</p>" },
  terms: { title: "Terms of Service", body: "<p>Use this service for informational purposes only.</p>" },
  disclosure: { title: "Affiliate Disclosure", body: "<p>We participate in the Amazon Associates program and may earn a commission on qualifying purchases made through our links.</p>" }
};

export default function Modal({ type, product, onClose }) {
  if (!type && !product) return null;

  const isProduct = !!product;
  const title = isProduct ? "Product Insights" : MODAL_CONTENT[type]?.title;
  const body = isProduct ? null : MODAL_CONTENT[type]?.body;

  return (
    <div className="modal-overlay active" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-body">
          {isProduct ? (
            <>
              <div className="specs-header">
                <div className="specs-icon"><i className={`fa-solid ${product.icon}`}></i></div>
                <div>
                  <div className="specs-title">{product.title}</div>
                  <div className="specs-price">${product.price}</div>
                </div>
              </div>
              <h4>Pros</h4>
              <ul className="specs-list">
                {product.pros.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
              <h4>Considerations</h4>
              <ul className="specs-list">
                {product.cons.map((c, i) => <li key={i} className="con">{c}</li>)}
              </ul>
            </>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: body }} />
          )}
        </div>
        {isProduct && (
          <div className="modal-footer" style={{ display: 'block' }}>
            <a href={buildAmzUrl(product.query)} target="_blank" rel="noreferrer"
              className="btn btn-primary" style={{ width: '100%' }}>
              Check Price &amp; Availability on Amazon
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
