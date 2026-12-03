import { Link } from "@tanstack/react-router";
import { useDocumentHead } from "@/hooks/useDocumentHead";

export function NotFoundPage() {
  useDocumentHead({
    title: "Halaman Tidak Ditemukan",
    path: "/404",
    noIndex: true,
  });

  return (
    <section className="bg-brand-blue text-white">
      <div className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col items-start justify-center gap-4 px-6 pb-20 pt-36 sm:px-10 lg:px-12">
        <p className="font-mono text-sm font-medium text-brand-neon">404</p>
        <h1 className="text-3xl font-bold sm:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="max-w-md text-base text-white/85">
          Alamat yang Anda tuju tidak tersedia pada landing page Makassar
          Hackathon 2026.
        </p>
        <Link
          to="/"
          className="mt-2 inline-flex h-12 items-center justify-center rounded-full border border-black bg-brand-amber px-6 text-sm font-semibold text-ink-button transition-transform hover:brightness-95"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}
