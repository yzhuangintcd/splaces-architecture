import { aboutImages } from "@/data/siteData";

// The studio photo, shown whole: the frame has the photo's own 3:2 shape, so nothing is cropped.
export default function OverlappingImages() {
  return <img src={aboutImages.main} alt={aboutImages.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />;
}
