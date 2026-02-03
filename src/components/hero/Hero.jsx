import "./hero.css";
import HeroText from "./HeroText";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-left">
        <HeroText />
      </div>

      <div className="hero-right">
        <HeroImage />
      </div>
    </section>
  );
}
