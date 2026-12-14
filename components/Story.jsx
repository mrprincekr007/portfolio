import Image from "next/image";
import { PlusIcon } from "@/components/icons";

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-globe" data-reveal>
            <Image
              src="/assets/globe.png"
              alt="Dotted globe illustration"
              width={265}
              height={172}
              sizes="(max-width: 860px) 70vw, 340px"
            />
          </div>

          <div className="story-content" data-reveal>
            <p className="story-text">
              Over the years, I&apos;ve worked with startups, agencies, and
              product teams to improve usability, increase engagement, and
              simplify digital experiences across web application and mobile
              platforms. My expertise lies primarily in product design and
              UI/UX, including mobile application design for iOS and Android.
            </p>
            <p className="story-strong">
              Designing Products That Create Measurable Impact
            </p>
            <div className="story-logos">
              <Image
                src="/assets/logos.png"
                alt="Grammephone, Robi, Orange, Sheba Group, Beatnik, Iovision and American Best IT logos"
                width={1060}
                height={84}
                sizes="(max-width: 860px) 90vw, 640px"
              />
            </div>
          </div>
        </div>

        <div className="blob-row" data-reveal>
          <div className="blob blob--one">
            <span className="blob-bar" aria-hidden="true" />
            Transform
          </div>
          <span className="blob-chevron" aria-hidden="true">
            &raquo;
          </span>
          <div className="blob blob--two">
            <span>Ideas Into Human-Centered</span>
            <span className="blob-arrow" aria-hidden="true">
              &#8599;
            </span>
          </div>
          <span className="blob-chevron" aria-hidden="true">
            &raquo;
          </span>
          <div className="blob blob--three">Digital Experiences</div>
        </div>

        <div className="stats" data-reveal>
          <div className="stats-photo">
            <PlusIcon className="stat-plus stat-plus--tl" />
            <PlusIcon className="stat-plus stat-plus--tr" />
            <PlusIcon className="stat-plus stat-plus--bl" />
            <PlusIcon className="stat-plus stat-plus--br" />
            <Image
              src="/assets/hands.png"
              alt="Sketching wireframes on paper"
              width={267}
              height={136}
              sizes="(max-width: 860px) 90vw, 460px"
            />
          </div>
          <div className="stats-card">
            <div className="stat-row">
              <span className="stat-number">150+</span>
              <span className="stat-tag">Projects Completed</span>
              <p>
                I have successfully completed a variety of projects across web
                and mobile.
              </p>
            </div>
            <div className="stat-row">
              <span className="stat-number">100%</span>
              <span className="stat-tag">Happy Clients</span>
              <p>
                I have worked with clients from different industries delivering
                designs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
