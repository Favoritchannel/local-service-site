import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";

interface GalleryProps {
  eyebrow?: string;
  title?: string;
  images: { src: string; alt: string; caption?: string }[];
}

export function Gallery({
  eyebrow = "Before & after",
  title = "Real homes. Real results.",
  images,
}: GalleryProps) {
  // Editorial asymmetric layout — first image is feature (col-span-7),
  // next two share row, then a balanced grid for the rest.
  const [first, second, third, ...rest] = images;

  return (
    <section
      id="gallery"
      data-section
      aria-labelledby="gallery-title"
      className="bg-surface-container-lowest"
    >
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <SectionLabel index="05" label={eyebrow} />
            <h2
              id="gallery-title"
              className="text-display mt-7 text-[36px] md:text-[52px] lg:text-[60px]"
            >
              {title}
            </h2>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 text-[16px] text-ink-soft leading-[1.65] self-end">
            Every photo is a real customer&apos;s home — no stock library. Hover any frame to look closer.
          </p>
        </div>

        {/* Feature row */}
        {first && (
          <div className="grid lg:grid-cols-12 gap-5 md:gap-7 mb-5 md:mb-7">
            <GalleryItem img={first} className="lg:col-span-7 aspect-[16/11]" priority />
            <div className="lg:col-span-5 grid grid-cols-1 gap-5 md:gap-7">
              {second && <GalleryItem img={second} className="aspect-[4/3]" />}
              {third && <GalleryItem img={third} className="aspect-[4/3]" />}
            </div>
          </div>
        )}

        {/* Remaining items balanced grid */}
        {rest.length > 0 && (
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {rest.map((img, i) => (
              <li key={i}>
                <GalleryItem img={img} className="aspect-[4/3]" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function GalleryItem({
  img,
  className = "",
  priority = false,
}: {
  img: { src: string; alt: string; caption?: string };
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl bg-surface-container-low ${className}`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes="(min-width:1024px) 40vw, (min-width:768px) 50vw, 100vw"
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
      />
      {img.caption && (
        <div
          className="absolute bottom-0 inset-x-0 p-5 md:p-6"
          style={{
            background:
              "linear-gradient(to top, rgba(30,27,24,0.85) 0%, rgba(30,27,24,0.3) 60%, transparent 100%)",
          }}
        >
          <span
            style={{ fontFamily: "var(--font-libre-caslon)" }}
            className="text-white italic text-[15px] md:text-[16px]"
          >
            {img.caption}
          </span>
        </div>
      )}
    </div>
  );
}
