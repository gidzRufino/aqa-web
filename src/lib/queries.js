import groq from "groq";
import { sanity } from "./sanity";

/* HomePage */
export async function getHomepage() {
  return await sanity.fetch(
    groq`*[_type == "homepage"][0]{
      heroTitle,
      heroSubtitle,
      ctaText,
      heroImage,
      stats[]
    }`
  );
}

/* Naviation */
export async function getNavigation() {
  return await sanity.fetch(
    groq`*[_type == "navigation"][0]{
      title,
      links[]{
        label,
        href
      }
    }`
  );
}

export async function getFooter() {
  return await sanity.fetch(
    groq`*[_type == "footer"][0]{
      brandName,
      brandDescription,
      platformLinks[]{
        label,
        href
      },
      companyLinks[]{
        label,
        href
      },
      legalLinks[]{
        label,
        href
      },
      copyright
    }`
  );
}

export async function getAbout() {
  return await sanity.fetch(
    groq`*[_type == "about"][0]{
      sectionTitle,
      heading,
      description,
      image,
      highlights[],
      ctaText,
      ctaHref
    }`
  );
}

export async function getServices() {
  return await sanity.fetch(
    groq`*[_type == "service"][0]{
      sectionTitle,
      items[]{
        badge,
        title,
        description,
        image{
          asset->{
            url
          },
          alt
        }
      }
    }`
  );
}