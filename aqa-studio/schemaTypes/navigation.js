export default {
    name: "navigation",
    title: "Navigation",
    type: "document",
  
    fields: [
      // =========================
      // BRANDING
      // =========================
      {
        name: "brand",
        title: "Brand",
        type: "object",
        fields: [
          {
            name: "name",
            title: "Brand Name",
            type: "string",
            initialValue: "AQADEMIX",
            validation: (Rule) => Rule.required()
          },
          {
            name: "logo",
            title: "Logo",
            type: "image",
            options: {
              hotspot: true
            }
          },
          {
            name: "logoAlt",
            title: "Logo Alt Text",
            type: "string"
          }
        ]
      },
  
      // =========================
      // NAVIGATION LINKS
      // =========================
      {
        name: "links",
        title: "Navigation Links",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              {
                name: "label",
                title: "Label",
                type: "string",
                validation: (Rule) => Rule.required()
              },
              {
                name: "href",
                title: "URL / Anchor",
                type: "string",
                validation: (Rule) => Rule.required()
              },
              {
                name: "type",
                title: "Link Type",
                type: "string",
                options: {
                  list: [
                    { title: "Internal", value: "internal" },
                    { title: "External", value: "external" }
                  ],
                  layout: "radio"
                },
                initialValue: "internal"
              },
              {
                name: "newTab",
                title: "Open in New Tab",
                type: "boolean",
                initialValue: false
              },
              {
                name: "highlight",
                title: "Highlight Link",
                type: "boolean",
                description: "Use for active or emphasized nav items"
              },
              {
                name: "icon",
                title: "Icon (optional)",
                type: "string"
              },
              {
                name: "order",
                title: "Display Order",
                type: "number"
              }
            ],
            preview: {
              select: {
                title: "label",
                subtitle: "href"
              }
            }
          }
        ]
      },
  
      // =========================
      // CTA BUTTON
      // =========================
      {
        name: "cta",
        title: "Call To Action",
        type: "object",
        fields: [
          {
            name: "label",
            title: "Button Label",
            type: "string",
            validation: (Rule) => Rule.required()
          },
          {
            name: "href",
            title: "Button Link",
            type: "string",
            validation: (Rule) => Rule.required()
          },
          {
            name: "style",
            title: "Button Style",
            type: "string",
            options: {
              list: [
                { title: "Primary", value: "primary" },
                { title: "Secondary", value: "secondary" },
                { title: "Outline", value: "outline" }
              ]
            },
            initialValue: "primary"
          },
          {
            name: "newTab",
            title: "Open in New Tab",
            type: "boolean",
            initialValue: false
          }
        ]
      },
  
      // =========================
      // META SETTINGS
      // =========================
      {
        name: "sticky",
        title: "Sticky Navigation",
        type: "boolean",
        initialValue: true
      },
  
      {
        name: "transparent",
        title: "Transparent Navbar",
        type: "boolean",
        initialValue: false
      }
    ],
  
    preview: {
      select: {
        title: "brand.name"
      }
    }
  };