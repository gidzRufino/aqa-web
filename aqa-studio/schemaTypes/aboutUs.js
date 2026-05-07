export default {
    name: "about",
    title: "About Us",
    type: "document",
    fields: [
      {
        name: "sectionTitle",
        title: "Section Title",
        type: "string",
        initialValue: "About Us"
      },
  
      {
        name: "heading",
        title: "Main Heading",
        type: "string"
      },
  
      {
        name: "description",
        title: "Description",
        type: "text"
      },
  
      {
        name: "image",
        title: "About Image",
        type: "image",
        options: {
          hotspot: true
        }
      },
  
      {
        name: "highlights",
        title: "Highlights",
        type: "array",
        of: [
          {
            type: "string"
          }
        ]
      },
  
      {
        name: "ctaText",
        title: "CTA Button Text",
        type: "string"
      },
  
      {
        name: "ctaHref",
        title: "CTA Button Link",
        type: "string"
      }
    ]
  };