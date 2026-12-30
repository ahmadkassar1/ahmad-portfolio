import type { Metadata } from "next";
import Link from "next/link";
import { labProjects } from "@/data/lab";
import "../home.css";

export const metadata: Metadata = {
  title: "Browser tools",
  description: "Five small tools by Ahmad Kassar that run in the browser: a dashboard, a form builder, test data, redaction and pricing.",
};

export default function LabIndex() {
  return (
    <main id="main" className="home">
      <section className="experience" style={{ minHeight: "100dvh", alignContent: "start" }}>
        <p><Link href="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Ahmad Kassar</Link></p>
        <h1 className="text-5xl font-bold tracking-tight">Five tools to try</h1>
        <p className="max-w-prose">Each one runs in your browser with sample data. Nothing you type is sent to a server.</p>
        <ul className="lab max-w-3xl text-lg">
          {labProjects.map((l) => (
            <li key={l.slug}><Link href={`/lab/${l.slug}`}><strong>{l.name}</strong><span>{l.blurb}</span></Link></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
