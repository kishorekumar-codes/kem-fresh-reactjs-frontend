
import { ArrowRight, Leaf, Sprout, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import missionFarming from "../assets/images/mission-farming.jpg";

const OurMission = () => {
  return (
    <div className="mission-page">
      {/* Hero */}
      <section className="mission-hero">
        <div className="mission-container">
          <span className="mission-label">OUR MISSION</span>

          <h1>
            Growing a Better Future,
            <br />
            Naturally.
          </h1>

          <p>
            Bringing nature closer to everyday life through
            organic farming, natural food and sustainable living.
          </p>

          <Link to="/our-farms" className="mission-button">
            Explore Our Farms <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="mission-story mission-container">
        <div className="mission-story-image">
          <img
            src={missionFarming}
            alt="Green agricultural farmland"
          />
        </div>

        <div className="mission-story-content">
          <span className="mission-label">WHY KEM FRESH</span>

          <h2>
            Good Food.
            <br />
            A Better Tomorrow.
          </h2>

          <p>
            We believe a healthy life begins with nature. At KEM FRESH,
            our aim is to bring people closer to natural food,
            responsible farming and sustainable living.
          </p>

          <p>
            From the soil we grow in to the food we share,
            we value the connection between nature, people and
            everyday life.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="mission-values">
        <div className="mission-container">
          <div className="mission-heading">
            <span className="mission-label">WHAT WE BELIEVE</span>
            <h2>Our Purpose, Our Promise.</h2>
          </div>

          <div className="mission-values-grid">
            <article className="mission-value-card">
              <Leaf size={30} />
              <h3>Natural Farming</h3>
              <p>
                Respecting nature and encouraging healthier
                ways of growing.
              </p>
            </article>

            <article className="mission-value-card">
              <Heart size={30} />
              <h3>Healthy Living</h3>
              <p>
                Making natural and wholesome food part of
                everyday life.
              </p>
            </article>

            <article className="mission-value-card">
              <Sprout size={30} />
              <h3>Sustainable Future</h3>
              <p>
                Building a greener future through thoughtful
                choices and responsible living.
              </p>
            </article>
          </div>
        </div>
      </section>

    </div>
  );
};

export default OurMission;
