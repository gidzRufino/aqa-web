export default {
    name: "service",
    title: "Services",
    type: "document",
  
    fields: [
      {
        name: "sectionTitle",
        title: "Section Title",
        type: "string",
        initialValue: "Features",
      },
  
      {
        name: "items",
        title: "Service Items",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              {
                name: "badge",
                title: "Badge Number",
                type: "string",
                description: "Example: 01, 02, 03",
              },
              {
                name: "title",
                title: "Title",
                type: "string",
              },
              {
                name: "description",
                title: "Description",
                type: "text",
              },
              {
                name: "image",
                title: "Feature Image",
                type: "image",
                options: {
                  hotspot: true,
                },
                fields: [
                  {
                    name: "alt",
                    title: "Alt Text",
                    type: "string",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };