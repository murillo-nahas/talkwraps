import Image from "next/image";
import type { GalleryItem } from "@/lib/site";

export function GalleryCard({
  item,
  priority = false,
  onOpen,
}: {
  item: GalleryItem;
  priority?: boolean;
  onOpen: () => void;
}) {
  return (
    <article className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-accent/40">
      <Image
        src={item.src}
        alt={item.title}
        width={item.width}
        height={item.height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        priority={priority}
        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 md:translate-y-2 md:group-hover:translate-y-0"
      >
        <p className="inline-flex rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-medium text-white">
          {item.category}
        </p>
        <h2 className="mt-3 text-lg font-semibold text-white">{item.title}</h2>
        <p className="mt-1 text-sm text-zinc-300 opacity-100 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-300 md:group-hover:max-h-24 md:group-hover:opacity-100">
          {item.description}
        </p>
        <p className="mt-3 text-sm text-accent opacity-100 md:opacity-0 md:transition-opacity md:duration-300 md:group-hover:opacity-100">
          View project +
        </p>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="absolute inset-0 cursor-pointer"
        aria-label={`View project: ${item.title}`}
      />
    </article>
  );
}
