
import { Coffee, Heart, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="about-page">

      <section className="about-hero">
        <p>WELCOME TO LUX CAFE</p>
        <h1>Where Every Moment Feels Special</h1>
        <p>
          Fresh Coffee. Delicious Food. Cozy Moments.
        </p>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900"
            alt="Beautiful cafe interior"
          />
        </div>

        <div className="about-text">
          <span>OUR STORY</span>
          <h2>Your Favourite Place to Unwind</h2>
          <p>
            Great coffee, fresh flavours and a welcoming space.
          </p>
          <p>
            Meet, relax and make every visit memorable.
          </p>
        </div>
      </section>

      <section className="about-values">
        <h2>What Makes Us Special?</h2>

        <div className="about-cards">
          <div className="about-card">
            <Coffee size={32} />
            <h3>Quality Coffee</h3>
            <p>Freshly brewed happiness in every cup.</p>
          </div>

          <div className="about-card">
            <Heart size={32} />
            <h3>Made with Care</h3>
            <p>Good food, thoughtfully prepared.</p>
          </div>

          <div className="about-card">
            <Award size={32} />
            <h3>Great Experience</h3>
            <p>A cozy place for beautiful moments.</p>
          </div>
        </div>
      </section>

    </section>
  );
}
