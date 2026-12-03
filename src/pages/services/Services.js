import React from "react";
import ServicePageLayout from "../../shared/ServicePageLayout";
import serviceHero from "../../assets/hero/homedel.jpg";
import personalShopperImage from "../../assets/hero/homecurated.jpg";
import consultationImage from "../../assets/hero/skin5.jpg";
import orderSupportImage from "../../assets/hero/homechat.jpg";

const Services = () => {
  return (
    <ServicePageLayout
      heroImage={serviceHero}
      heroAlt="Shopping services overview"
      eyebrow="Support that makes shopping easier"
      title="Support that makes shopping easier"
      intro="Just A Girl is growing into more than a storefront. This section brings together the extra help our customers may need before, during, and after they place an order."
      sections={[
        {
          heading: "Personal shopping help",
          body: "Get direction when you need help choosing between beauty, fashion, or decor pieces that match your taste and budget.",
          image: personalShopperImage,
          to: "/personal-shopper",
          cta: "Open personal shopping help",
        },
        {
          heading: "Beauty consultations",
          body: "We can guide shoppers toward products that suit their goals so the store feels curated, not overwhelming.",
          image: consultationImage,
          to: "/consultations",
          cta: "Open beauty consultations",
        },
        {
          heading: "Order support",
          body: "From delivery updates to returns and order issues, this area connects the key help pages customers usually look for first.",
          image: orderSupportImage,
          to: "/contact-us",
          cta: "Open order support",
        },
      ]}
    />
  );
};

export default Services;
