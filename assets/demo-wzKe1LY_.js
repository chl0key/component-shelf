var e=`import {
  ImageViewer,
  ImageViewerGallery,
  ImageViewerThumbnail,
  ImageViewerContent,
  ImageViewerCounter,
  ImageViewerClose,
  ImageViewerPrevious,
  ImageViewerCaption,
  ImageViewerNext,
} from "./beui-morphing-lightbox";

// Local placeholder picture (an SVG drawn in code), so the demo needs no web images.
const scene = (sky: string, hill: string, sun: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="667" viewBox="0 0 1000 667"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${sky}"/><stop offset="1" stop-color="#fef3c7"/></linearGradient></defs><rect width="1000" height="667" fill="url(#s)"/><circle cx="720" cy="230" r="80" fill="\${sun}"/><path d="M0 470 L220 300 L420 460 L640 280 L1000 480 L1000 667 L0 667Z" fill="\${hill}"/><path d="M0 560 Q500 470 1000 560 L1000 667 L0 667Z" fill="#0f172a" fill-opacity="0.35"/></svg>\`,
  )}\`;

const images = [
  {
    id: "architecture",
    src: scene("#a5b4fc", "#312e81", "#fde68a"),
    alt: "Sculptural architecture",
    width: 1600,
    height: 2000,
    caption: "01 / Form and light",
  },
  {
    id: "landscape",
    src: scene("#7dd3fc", "#166534", "#fef08a"),
    alt: "Open landscape",
    width: 1600,
    height: 2000,
    caption: "02 / A little room to breathe",
  },
  {
    id: "workspace",
    src: scene("#fdba74", "#7c2d12", "#fff7ed"),
    alt: "Light-filled workspace",
    width: 1600,
    height: 2000,
    caption: "03 / Places to make things",
  },
];

export default function Demo() {
  return (
    <div className="w-[340px]">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Collected moments
          </p>
          <h3 className="text-lg font-medium tracking-tight">
            Look a little closer.
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">3 photographs</span>
      </div>
      <ImageViewer images={images} label="Collected photographs">
        <ImageViewerGallery className="grid-cols-3 gap-2 sm:gap-3">
          {images.map((image) => (
            <ImageViewerThumbnail key={image.id} imageId={image.id} />
          ))}
        </ImageViewerGallery>
        <ImageViewerContent
          header={
            <>
              <ImageViewerCounter />
              <ImageViewerClose />
            </>
          }
        >
          <ImageViewerPrevious />
          <ImageViewerCaption />
          <ImageViewerNext />
        </ImageViewerContent>
      </ImageViewer>
      <p className="mt-4 text-xs text-muted-foreground">
        Open a photograph. Swipe or use the arrows to explore.
      </p>
    </div>
  );
}
`;export{e as default};