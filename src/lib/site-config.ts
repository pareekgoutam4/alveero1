// Single source for Alveero contact details and form options.
// Used by Nav, Footer, floating buttons, the Contact page, the About page and the lead API.

export const CONTACT = {
  phoneDisplay: "+91 87329 79515",
  phoneHref: "tel:+918732979515",
  whatsappNumber: "918732979515",
  email: "alveero.official@gmail.com",
  showroomName: "Alveero Showroom, Surat",
  addressLines: ["227 SK Industrial Society 2, Saga Furniture Lane", "near Sosyo Circle, U M Road", "Surat, Gujarat 395 017"],
  address: "227 SK Industrial Society 2, Saga Furniture Lane, near Sosyo Circle, U M Road, Surat, Gujarat 395 017",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=227+SK+Industrial+Society+2+Saga+Furniture+Lane+near+Sosyo+Circle+U+M+Road+Surat+Gujarat+395017",
};

export const WHATSAPP_DEFAULT_TEXT = "Hi Alveero, I'd like to inquire about your aluminium window and glass systems.";
export const whatsappUrl = (text: string = WHATSAPP_DEFAULT_TEXT) => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Simple, customer-friendly categories for every form dropdown (value = collection slug). */
export const PRODUCT_OPTIONS: { value: string; label: string }[] = [
  { value: "sliding-windows", label: "Sliding Windows" },
  { value: "sliding-folding", label: "Sliding & Folding Systems" },
  { value: "partitions", label: "Partitions" },
  { value: "shower-cubicles", label: "Shower Cubicles" },
  { value: "railings", label: "Railings" },
  { value: "doors", label: "Doors" },
  { value: "not-sure", label: "Multiple / Not Sure Yet" },
];
export const productLabel = (v: string) => PRODUCT_OPTIONS.find((o) => o.value === v)?.label ?? "";

export const CUSTOMER_TYPES = ["Homeowner", "Architect / Interior Designer", "Builder / Developer", "Contractor", "Dealer", "Other"];

export const TIME_SLOTS = ["Morning (10 am – 1 pm)", "Afternoon (1 pm – 4 pm)", "Evening (4 pm – 7 pm)"];

export type FormType = "Free Quote" | "Showroom Visit" | "General Inquiry" | "Product Inquiry";
export const FORM_TYPES: FormType[] = ["Free Quote", "Showroom Visit", "General Inquiry", "Product Inquiry"];
