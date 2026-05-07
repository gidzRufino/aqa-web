export default {
    name: "homepage",
    title: "Homepage",
    type: "document",
    fields: [
      {
        name: "heroTitle",
        title: "Hero Title",
        type: "string",
      },
      {
        name: "heroSubtitle",
        title: "Hero Subtitle",
        type: "text",
      },
      {
        name: "ctaText",
        title: "CTA Button Text",
        type: "string",
      },
      {
        name: "heroImage",
        title: "Hero Image",
        type: "image",
        options: {
          hotspot: true,
        },
      },
      {
        name: "stats",
        title: "Stats",
        type: "array",
        of: [
          {
            type: "string",
          },
        ],
      },
    ],
  };