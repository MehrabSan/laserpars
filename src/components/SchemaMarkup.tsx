import { Helmet } from "react-helmet-async";

const BASE_URL = "https://lazerpars.ir";
const ADDRESS = "تهران، شهرک صنعتی چهاردانگه، خیابان ۲۱، میدان تجارت، مجتمع TSW (تجارت جنوبی)، طبقه اول، واحد ۱۲۰";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "لیزر پارس",
  alternateName: "Laser Pars",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description: "خدمات لیزر چهاردانگه - برش لیزر فایبر و CO2، حکاکی فلزات لیزر پارس. کارگاه تخصصی برش و حکاکی در چهاردانگه.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "تهران",
    addressRegion: "تهران",
    streetAddress: "شهرک صنعتی چهاردانگه، خیابان ۲۱، میدان تجارت، مجتمع TSW، طبقه اول، واحد ۱۲۰",
    addressCountry: "IR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+98-912-857-8099",
    contactType: "customer service",
    areaServed: "IR",
    availableLanguage: "Persian",
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  },
  sameAs: [
    "https://www.instagram.com/galerylaserpars",
    "https://t.me/omidkarimi1992",
  ],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#localbusiness`,
  name: "لیزر پارس",
  image: `${BASE_URL}/og-image.png`,
  description: "خدمات لیزر چهاردانگه - برش لیزر فایبر، حکاکی فلزات لیزر پارس. استند، تندیس، لوح تقدیر، حکاکی چوب و پلکسی.",
  url: BASE_URL,
  telephone: "+98-912-857-8099",
  address: {
    "@type": "PostalAddress",
    addressLocality: "تهران",
    addressRegion: "تهران",
    streetAddress: ADDRESS,
    addressCountry: "IR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.57379513586754,
    longitude: 51.30145767625478,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  priceRange: "$$",
};

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "لیزر پارس",
  description: "خدمات لیزر چهاردانگه - برش لیزر فایبر، حکاکی فلزات لیزر پارس.",
  url: BASE_URL,
  publisher: { "@id": `${BASE_URL}/#organization` },
  inLanguage: "fa",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/contact?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

interface SchemaMarkupProps {
  schemas: object[];
}

export const SchemaMarkup = ({ schemas }: SchemaMarkupProps) => (
  <Helmet>
    {schemas.map((schema, index) => (
      <script key={index} type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    ))}
  </Helmet>
);

export default SchemaMarkup;
