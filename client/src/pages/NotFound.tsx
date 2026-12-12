import { ArrowRight } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";

export function NotFound() {
  return (
    <>
      <main className="flex min-h-[65vh] flex-col items-center justify-center gap-6 px-5 text-center">
        <h1 className="m-0 font-bondwell-serif text-4xl font-bold text-ink">
          Page not found
        </h1>
        <ButtonLink to="/" variant="primary">
          Return to Home <ArrowRight size={15} />
        </ButtonLink>
      </main>
    </>
  );
}
