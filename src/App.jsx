import VisitForm from './components/VisitForm.jsx';

export default function App() {
  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">US Visit</p>
        <h1>Connections &amp; Queries</h1>
        <p className="lead">
          Share your details, references, and meeting topics so we can plan
          meaningful connections during the visit.
        </p>
      </header>
      <VisitForm />
      <footer className="page-footer">
        <p>Responses are emailed to the configured recipient.</p>
      </footer>
    </div>
  );
}
