import { PageHeading } from "./components/ui/PageHeading";

const swatches = [
  { label: "Azul trans", box: "bg-trans-blue text-foreground" },
  { label: "Rosa trans", box: "bg-trans-pink text-foreground" },
  { label: "Azul suave", box: "bg-blue-tint text-foreground" },
  { label: "Rosa suave", box: "bg-pink-tint text-foreground" },
  { label: "Azul escuro", box: "bg-blue-ink text-white" },
  { label: "Rosa escuro", box: "bg-pink-ink text-white" },
  { label: "Roxo escuro", box: "bg-nb-purple-ink text-white" },
  { label: "Amarelo", box: "bg-nb-yellow text-foreground" },
];

export default function HomePage() {
  return (
    <>
      <PageHeading
        title="Biblioteca do pensamento trans"
        description="Página inicial provisória: confira as fontes e a paleta."
      />
      <section className="mx-auto w-full max-w-5xl px-6">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((item) => (
            <li
              key={item.label}
              className={`rounded-lg border border-border p-4 font-medium ${item.box}`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}