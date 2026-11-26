import { defineField, defineType } from "sanity";

export const contactPageType = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fields: [
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      type: "string",
      initialValue: "CONNECT WITH NANOSOCIALS",
    }),
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      initialValue: "Get in touch. Good campaigns deserve to travel.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 3,
      initialValue:
        "Launching a product drop or putting 20 creators on one brief? Tell us what you need, and we'll reply within 24 hours.",
    }),
    defineField({
      name: "email",
      title: "General Inquiries Email",
      type: "string",
      initialValue: "info@nanosocials.com",
    }),
    defineField({
      name: "addressTitle",
      title: "HQ Title",
      type: "string",
      initialValue: "HQ & Creator Studio",
    }),
    defineField({
      name: "addressLocation",
      title: "Location",
      type: "string",
      initialValue: "Lagos, Nigeria",
    }),
    defineField({
      name: "responseSla",
      title: "Reply Time",
      type: "string",
      initialValue: "Within 24 Hours (Monday to Friday, 9am to 6pm WAT)",
    }),
  ],
});
