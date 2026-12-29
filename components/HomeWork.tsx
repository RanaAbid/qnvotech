import Link from "next/link";

export function HomeWork() {
  return (
    <section className="studio-section" id="work" aria-labelledby="work-heading">
      <div className="studio-wrap">
        <p className="studio-kicker">
          <i aria-hidden="true" />
          Our work
        </p>
        <div className="studio-sec-head">
          <h2 id="work-heading">
            Platform studies<span>.</span>
          </h2>
          <Link href="/use-cases/" className="studio-outline">
            View all work
          </Link>
        </div>
        <div className="studio-studies">
          <article>
            <div className="studio-mock">
              <div className="studio-panel">
                <p className="studio-panel-head">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Support inbox
                </p>
                <p className="studio-panel-row">
                  <span>Order status question</span>
                  <b>Answered</b>
                </p>
                <p className="studio-panel-row">
                  <span>Appointment request</span>
                  <b>Booked</b>
                </p>
                <p className="studio-panel-row">
                  <span>Needs a person</span>
                  <b className="is-wait">Handed over</b>
                </p>
              </div>
            </div>
            <h3>AI customer support agent</h3>
            <p>How a support agent answers repeat questions from approved company knowledge, then passes harder cases to a person.</p>
            <Link href="/use-cases/#customer-support">Read the support use case</Link>
          </article>
          <article>
            <div className="studio-mock is-docs">
              <div className="studio-panel">
                <p className="studio-panel-head">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <path d="M14 2v6h6" />
                    <path d="M8 13h8" />
                    <path d="M8 17h5" />
                  </svg>
                  Invoice fields
                </p>
                <p className="studio-panel-row">
                  <span>Invoice number</span>
                  <b>Extracted</b>
                </p>
                <p className="studio-panel-row">
                  <span>Tax and amount</span>
                  <b>Checked</b>
                </p>
                <p className="studio-panel-row">
                  <span>Ready for review</span>
                  <b className="is-wait">In review</b>
                </p>
              </div>
            </div>
            <h3>AI invoice and document processing</h3>
            <p>How invoice PDFs are read into structured fields, checked, and held for a person before the records are saved.</p>
            <Link href="/use-cases/#invoice-processing">Read the invoice use case</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
