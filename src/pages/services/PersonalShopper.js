import personalShopperHero from "../../assets/hero/homecurated.jpg";
import styleMatchImage from "../../assets/hero/homeopen.jpg";
import giftSupportImage from "../../assets/hero/home1.jpg";
import curatedHelpImage from "../../assets/hero/homechat.jpg";
import ServiceIntro from "../../sections/services/ServiceIntro";
import ServiceCards from "../../sections/services/ServiceCards";
import "../../styles/pages/services/Services.css";

const cards = [
  {
    heading: "Style matching",
    body: "We help narrow your options down to pieces that match your aesthetic, occasion, and preferences so shopping feels more intentional.",
    image: styleMatchImage,
  },
  {
    heading: "Gift support",
    body: "If you are shopping for someone else, this service can help you pull together thoughtful gift picks without second-guessing every choice.",
    image: giftSupportImage,
  },
  {
    heading: "Curated recommendations",
    body: "When you are not sure where to start, we can help point you toward combinations that work well together and feel true to your personal style.",
    image: curatedHelpImage,
    to: "/contact-us",
    cta: "Get personal shopping help",
  },
];

export default function PersonalShopper() {
  return (
    <section className="service-page">
      <ServiceIntro
        label="Curated Help for Your Personal Style"
        image={personalShopperHero}
        imageAlt="Personal shopper service"
        title="Personal shopper"
        description="Get more guided help choosing beauty, fashion, accessories, or decor that fit your style, mood, and budget without feeling overwhelmed."
      />
      <ServiceCards cards={cards} />
    </section>
  );
}
