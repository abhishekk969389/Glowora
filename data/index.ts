import gloworaData from "./glowora.json";

export type RawGloworaData = typeof gloworaData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = gloworaData.GloworaCosmetics.sections;

export type GloworaBrandData = typeof sec.Brand.variants.GloworaBrand1;
export type GloworaHeaderData = typeof sec.Header.variants.GloworaHeader1;
export type GloworaBannerData = typeof sec.Banner.variants.GloworaBanner1;
export type GloworaAboutData = typeof sec.AboutSection.variants.GloworaAbout1;
export type GloworaCategoriesData = typeof sec.Categories.variants.GloworaCategories1;
export type GloworaFeaturedData = typeof sec.FeaturedCollection.variants.GloworaFeatured1;
export type GloworaGalleryData = typeof sec.Gallery.variants.GloworaGallery1;
export type GloworaTestimonialData = typeof sec.Testimonial.variants.GloworaTestimonial1;
export type GloworaContactData = typeof sec.Contact.variants.GloworaContact1;
export type GloworaFooterData = typeof sec.Footer.variants.GloworaFooter1;

export const site = {
  brand: sec.Brand.variants.GloworaBrand1,
  navbar: sec.Header.variants.GloworaHeader1,
  banner: sec.Banner.variants.GloworaBanner1,
  about: sec.AboutSection.variants.GloworaAbout1,
  categories: sec.Categories.variants.GloworaCategories1,
  featured: sec.FeaturedCollection.variants.GloworaFeatured1,
  gallery: sec.Gallery.variants.GloworaGallery1,
  testimonial: sec.Testimonial.variants.GloworaTestimonial1,
  contact: sec.Contact.variants.GloworaContact1,
  footer: sec.Footer.variants.GloworaFooter1,
};

export default gloworaData;
