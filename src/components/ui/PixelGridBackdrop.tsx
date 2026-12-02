interface PixelCell {
  /** Offset kolom grid (16px) relatif terhadap garis tengah halaman */
  col: number;
  /** Baris grid (16px) dari tepi atas area biru */
  row: number;
  color: string;
  opacity?: number;
}

const GRID_CELL_PX = 16;
const CANVAS_COLS = 200; // 3200px total width
const CENTER_COL = CANVAS_COLS / 2; // col 100 = 1600px (tepat di tengah halaman)

/**
 * Klaster piksel dekoratif yang terkunci presisi pada sel grid 16x16px,
 * terinspirasi dari aksen grid halaman github.com namun selaras dengan
 * palet warna Makassar Hackathon 2026 di atas latar biru #005ad9.
 * Seluruh koordinat berada di luar kontainer konten max-w-[1200px] (±37.5 kol).
 */
const PIXEL_CLUSTERS: readonly PixelCell[] = [
  // Aksen sudut kiri atas
  { col: -39, row: 2, color: "#a7d23f" },
  { col: -39, row: 3, color: "#f9ab00" },

  // Aksen sudut kanan atas
  { col: 38, row: 3, color: "#60a5fa" },
  { col: 39, row: 3, color: "#e1ff00" },

  // Klaster utama sisi kanan (gaya cascade / spark pixel ala GitHub)
  { col: 43, row: 12, color: "#60a5fa" },
  { col: 43, row: 13, color: "#34a853" },
  { col: 43, row: 14, color: "#a7d23f" },
  { col: 39, row: 15, color: "#93c5fd" },
  { col: 42, row: 15, color: "#e1ff00" },
  { col: 40, row: 16, color: "#60a5fa" },
  { col: 42, row: 16, color: "#f9ab00" },
  { col: 40, row: 17, color: "#f9ab00" },
  { col: 41, row: 17, color: "#fb923c" },
  { col: 42, row: 17, color: "#f9ab00" },
  { col: 41, row: 18, color: "#ea4335" },

  // Klaster penyeimbang sisi kiri bawah (area Save the Date)
  { col: -42, row: 27, color: "#e1ff00" },
  { col: -41, row: 28, color: "#a7d23f" },
  { col: -43, row: 29, color: "#60a5fa" },
  { col: -42, row: 29, color: "#f9ab00" },
  { col: -41, row: 30, color: "#ffffff", opacity: 0.85 },
];

export function PixelGridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Sistem koordinat 16px terpusat bersama agar piksel terkunci 100% di grid */}
      <div className="absolute inset-y-0 left-1/2 w-[3200px] -translate-x-1/2">
        <div className="pixel-grid-pattern absolute inset-0" />

        {PIXEL_CLUSTERS.map((cell) => (
          <span
            key={`${cell.col}-${cell.row}`}
            className="absolute block"
            style={{
              left: `${(CENTER_COL + cell.col) * GRID_CELL_PX}px`,
              top: `${cell.row * GRID_CELL_PX}px`,
              width: `${GRID_CELL_PX}px`,
              height: `${GRID_CELL_PX}px`,
              backgroundColor: cell.color,
              opacity: cell.opacity ?? 0.95,
            }}
          />
        ))}
      </div>

      {/* Kedalaman cahaya halus agar tetap mempertahankan #005ad9 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 50% 42%, rgba(255, 255, 255, 0.05), transparent 72%)",
        }}
      />
    </div>
  );
}
