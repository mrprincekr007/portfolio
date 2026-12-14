import Image from "next/image";

const items = [
  { type: "shape", variant: "blue" },
  { type: "image", src: "/assets/project-mail-marketing.png", h: 250, w: 395 },
  { type: "shape", variant: "dark" },
  { type: "image", src: "/assets/project-real-estate.png", h: 270, w: 419 },
  { type: "image", src: "/assets/project-software-agency.png", h: 230, w: 373 },
  { type: "shape", variant: "blue" },
  { type: "image", src: "/assets/hands.png", h: 220, w: 432 },
  { type: "shape", variant: "dark" },
  { type: "image", src: "/assets/project-business-website.png", h: 270, w: 405 },
];

function Item({ item }) {
  if (item.type === "shape") {
    return (
      <span
        className={`marquee-shape marquee-shape--${item.variant}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <span className="marquee-item">
      <Image
        src={item.src}
        alt=""
        width={item.w}
        height={item.h}
        sizes="330px"
      />
    </span>
  );
}

export default function RecentDesigns() {
  return (
    <section className="recent" aria-label="Recent design work">
      <p className="recent-label" data-reveal>
        Some of my Recent Design
      </p>
      <div className="marquee">
        <div className="marquee-track">
          {items.map((item, index) => (
            <Item key={`a-${index}`} item={item} />
          ))}
          {items.map((item, index) => (
            <Item key={`b-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
