
import { ArrowRight, MapPin, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import farmTiruvannamalai from "../assets/images/farm-tiruvannamalai.jpg";
import farmKolliHills from "../assets/images/farm-kolli-hills.jpg";
import farmIntro from "../assets/images/farm-intro.jpg";


const farms = [
  {
    name: "Tiruvannamalai",
    description:
      "A place where our journey is connected to the land, farming and nature.",
    image: farmTiruvannamalai,
  },
  {
    name: "Kolli Hills",
    description:
      "Inspired by the natural beauty of the hills and their rich agricultural surroundings.",
    image: farmKolliHills,
  },
];

const OurFarms = () => {
  return (
    <div className="farms-page">
      {/* Hero */}
      <section className="farms-hero">
        <div className="farms-container">
          <span className="farms-label">OUR FARMS</span>

          <h1>
            Where Nature
            <br />
            Meets Farming.
          </h1>

          <p>
            From Tiruvannamalai to Kolli Hills,
            discover the places behind KEM FRESH.
          </p>

          <a href="#farm-locations" className="farms-button">
            Explore Our Farms <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="farms-intro farms-container">
        <div className="farms-intro-content">
          <span className="farms-label">ROOTED IN NATURE</span>

          <h2>
            Closer to the Land.
            <br />
            Closer to Nature.
          </h2>

          <p>
            Every farming journey begins with the land. At KEM FRESH,
            we celebrate the places, people and natural surroundings
            that inspire our approach to farming and sustainable living.
          </p>

          <p>
            Our farms represent our connection to nature and
            our vision of a greener future.
          </p>
        </div>

        <div className="farms-intro-image">
          <img
            src={farmIntro}
            alt="Natural green farming landscape"
          />
        </div>
      </section>

      {/* Farm Locations */}
      <section id="farm-locations" className="farms-locations">
        <div className="farms-container">
          <div className="farms-heading">
            <span className="farms-label">EXPLORE OUR LOCATIONS</span>
            <h2>Our Farms</h2>
            <p>
              Discover the landscapes that are part of our story.
            </p>
          </div>

          <div className="farms-grid">
            {farms.map((farm) => (
              <article className="farm-card" key={farm.name}>
                <div className="farm-card-image">
                  <img src={farm.image} alt={farm.name} />
                </div>

                <div className="farm-card-content">
                  <span className="farm-location">
                    <MapPin size={15} />
                    Tamil Nadu, India
                  </span>

                  <h3>{farm.name}</h3>

                  <p>{farm.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurFarms;
