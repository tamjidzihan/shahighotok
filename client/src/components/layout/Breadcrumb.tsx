import { Home } from "lucide-react";
import { Link } from "react-router-dom";

export function Breadcrumb({ title }: { title: string }) {
  return (
    <>
      <div className="flex min-h-35.25 items-center bg-surface-warm py-5.75">
        <div className="page-container">
          <h1 className="mb-2.5 mt-0 text-[27px] font-bold tracking-tight text-ink">
            {title}
          </h1>
          <div className="flex items-center gap-3 text-[13px] text-ink">
            <Link
              className="inline-flex items-center gap-2 text-maroon-800"
              to="/"
            >
              <Home size={14} /> Home
            </Link>
            <span>›</span>
            <span>{title}</span>
          </div>
        </div>
      </div>
    </>
  );
}
