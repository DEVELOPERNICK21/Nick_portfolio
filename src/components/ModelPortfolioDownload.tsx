"use client";

import Image from "next/image";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import ScrollReveal from "@/components/ScrollReveal";
import { PORTFOLIO_PDF, PORTFOLIO_PDF_FILENAME } from "@/data/media";
import { IMAGE_BLUR_DATA_URL } from "@/lib/imagePlaceholders";

interface ModelPortfolioDownloadProps {
  id?: string;
  compact?: boolean;
  variant?: "default" | "editorial";
}

/**
 * Slide previews of the comp card PDF (v9 is a landscape 16:9 deck): cover, polaroids, short film.
 * Order matters for the fan-out animation: left card, front card, right card.
 * Regenerate these three images when the PDF changes (v9 pages 1, 7 and 4):
 *   pdftoppm -r 48 -f <page> -l <page> -jpeg -jpegopt quality=80 <pdf> <out>
 */
const PREVIEWS = [
  {
    src: "/downloads/comp-preview-1.jpg",
    alt: "Comp card cover — Nikhil Kubde, fashion and lifestyle model, based in Pune",
    place: "left-0 top-[16%] w-[58%]",
    tilt: "-rotate-[4deg]",
  },
  {
    src: "/downloads/comp-preview-2.jpg",
    alt: "Polaroids — front, side, back and three-quarter with measurements",
    place: "left-[17%] top-0 z-10 w-[66%]",
    tilt: "",
  },
  {
    src: "/downloads/comp-preview-3.jpg",
    alt: "Selected work — Ram India Group short film, behind the scenes",
    place: "right-0 top-[16%] w-[58%]",
    tilt: "rotate-[4deg]",
  },
] as const;

export default function ModelPortfolioDownload({
  id = "comp-card",
  variant = "default",
}: ModelPortfolioDownloadProps) {
  const isEditorial = variant === "editorial";

  // Plain <a> on purpose: a Next <Link> would prefetch the whole PDF in the background.
  const openProps = {
    href: PORTFOLIO_PDF,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <section id={id} className={isEditorial ? "ed-section" : "premium-section pt-8"}>
      <div className='container-custom'>
        <div
          className={`${isEditorial ? "ed-surface" : "premium-surface"} overflow-hidden p-6 md:p-10`}
        >
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8'>
            <div>
              <p className={isEditorial ? "ed-kicker" : "premium-kicker"}>
                Agency Comp Card
              </p>
              <h2
                className={`${isEditorial ? "ed-heading" : "premium-heading"} mt-3 text-3xl md:text-4xl`}
              >
                Portfolio PDF — Singles & Polaroids
              </h2>
              <p
                className={`${isEditorial ? "ed-body" : "premium-body"} mt-3 max-w-2xl`}
              >
                View or download the official comp card with measurements, singles,
                and polaroids — ready for casting and brand bookings.
              </p>
            </div>
            <div className='flex flex-wrap gap-3'>
              <a
                href={PORTFOLIO_PDF}
                download={PORTFOLIO_PDF_FILENAME}
                className={isEditorial ? "ed-button" : "premium-button"}
              >
                <FaDownload />
                Download PDF
              </a>
              <a
                {...openProps}
                className={
                  isEditorial ? "ed-button-secondary" : "premium-button-secondary"
                }
              >
                <FaExternalLinkAlt />
                Open Full Screen
              </a>
            </div>
          </div>

          <ScrollReveal direction='fade' variant='fan' className='relative mx-auto aspect-[2/1] w-full max-w-3xl'>
            {PREVIEWS.map((page) => (
              <div key={page.src} className={`absolute ${page.place}`}>
                <a
                  {...openProps}
                  aria-label='Open the full comp card PDF'
                  className={`relative block aspect-video overflow-hidden rounded-md bg-black shadow-premium ring-1 ring-black/10 transition-transform duration-500 ease-premium hover:-translate-y-2 ${page.tilt}`}
                >
                  <Image
                    src={page.src}
                    alt={page.alt}
                    fill
                    sizes='(max-width: 640px) 66vw, 520px'
                    quality={80}
                    loading='lazy'
                    placeholder='blur'
                    blurDataURL={IMAGE_BLUR_DATA_URL}
                    className='object-cover'
                  />
                </a>
              </div>
            ))}
          </ScrollReveal>
          <p className='mt-4 text-center text-sm text-zinc-500'>
            Tap a slide to open the full PDF.
          </p>
        </div>
      </div>
    </section>
  );
}
