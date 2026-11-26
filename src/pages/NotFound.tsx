import { ArrowLeft } from "lucide-react";
import PageField from "@/components/site/PageField";

const NotFound = () => (
  <>
    <PageField />
    <main className="page-content wrap" style={{ minHeight: "100svh", display: "grid", alignContent: "center", gap: 20 }}>
      <h1 className="t-display">404</h1>
      <p className="t-lead">Nothing lives at this address. The portfolio is one page.</p>
      <div>
        <a href="/" className="btn btn-primary">
          <ArrowLeft aria-hidden="true" />
          Back to the portfolio
        </a>
      </div>
    </main>
  </>
);

export default NotFound;
