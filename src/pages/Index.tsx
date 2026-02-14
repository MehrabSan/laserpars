import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import QuoteRequestForm from "@/components/QuoteRequestForm";
import LocationMap from "@/components/LocationMap";
import Footer from "@/components/Footer";
import SchemaMarkup, { organizationSchema, localBusinessSchema, webSiteSchema } from "@/components/SchemaMarkup";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>لیزر پارس | خدمات لیزر چهاردانگه - برش لیزر فایبر و حکاکی فلزات</title>
        <meta name="description" content="خدمات لیزر چهاردانگه: برش لیزر فایبر و CO2، حکاکی فلزات لیزر پارس. کارگاه تخصصی برش و حکاکی در شهرک صنعتی چهاردانگه - چوب، پلکسی، MDF." />
        <meta name="keywords" content="خدمات لیزر چهاردانگه, برش لیزر فایبر, حکاکی فلزات لیزر پارس, برش لیزری چهاردانگه, حکاکی لیزری تهران, لیزر پارس" />
        <link rel="canonical" href="https://lazerpars.ir/" />
        <meta property="og:title" content="لیزر پارس | خدمات لیزر چهاردانگه - برش لیزر فایبر و حکاکی فلزات" />
        <meta property="og:description" content="خدمات لیزر چهاردانگه: برش لیزر فایبر و CO2، حکاکی فلزات لیزر پارس. کارگاه تخصصی در چهاردانگه." />
        <meta property="og:url" content="https://lazerpars.ir/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaMarkup schemas={[organizationSchema, localBusinessSchema, webSiteSchema]} />
      <div className="min-h-screen">
        <Header />
        <main id="main-content">
          <Hero />
          <Services />
          <Portfolio />
          <QuoteRequestForm />
          <LocationMap />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
