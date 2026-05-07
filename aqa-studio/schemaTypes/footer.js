export default {
    name: "footer",
    title: "Footer",
    type: "document",
    fields: [
      {
        name: "brandName",
        title: "Brand Name",
        type: "string",
        initialValue: "AQADEMIX"
      },
  
      {
        name: "brandDescription",
        title: "Brand Description",
        type: "text"
      },
  
      {
        name: "platformLinks",
        title: "Platform Links",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              { name: "label", type: "string" },
              { name: "href", type: "string" }
            ]
          }
        ]
      },
  
      {
        name: "companyLinks",
        title: "Company Links",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              { name: "label", type: "string" },
              { name: "href", type: "string" }
            ]
          }
        ]
      },
  
      {
        name: "legalLinks",
        title: "Legal Links",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              { name: "label", type: "string" },
              { name: "href", type: "string" }
            ]
          }
        ]
      },
  
      {
        name: "copyright",
        title: "Copyright Text",
        type: "string"
      }
    ]
  };