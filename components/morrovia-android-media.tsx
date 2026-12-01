import Image from "next/image";
import { CaseStudyPreviewImage } from "@/components/case-study-preview-image";
import type { CaseStudyMedia } from "@/lib/case-studies";

const root = "/morrovia/android";
const heroScreens = [
  { file: "overview-v2", alt: "Android prototype trip overview with destinations, dates and stop cards" },
  { file: "map-v2", alt: "Android prototype map showing the route between Tokyo, Kanazawa and Takayama" },
];
const steps: CaseStudyMedia[] = [
  { src: `${root}/itinerary.webp`, alt: "Kanazawa itinerary with a 16:00 slot marked Add a plan", caption: "Start from a time that’s free" },
  { src: `${root}/activity-picker.webp`, alt: "Activity picker with photos and Gold Leaf Crafting selected", caption: "Compare ideas without leaving the plan" },
  { src: `${root}/activity-added.webp`, alt: "Gold Leaf Crafting appears on Day 5, marked Not booked", caption: "Keep the idea without booking it" },
];

export function MorroviaAndroidHero() {
  return (
    <>
      <figcaption className="font-mono">Android prototype</figcaption>
      <div className="morro-android-art">
        <div className="morro-android-route-key">
          <p className="font-mono">Sample trip</p>
          <p className="morro-android-route-country">Japan</p>
          <ol aria-label="Sample route stops">
            <li>Tokyo</li>
            <li>Kanazawa</li>
            <li>Takayama</li>
          </ol>
        </div>
        <div className="morro-android-hero-screens">
          {heroScreens.map(({ file, alt }) => (
            <Image key={file} src={`${root}/${file}.webp`} width={780} height={1688}
              alt={alt} sizes="(max-width: 760px) 42vw, (max-width: 1700px) 24vw, 300px" />
          ))}
        </div>
      </div>
    </>
  );
}

const transportApp: CaseStudyMedia = {
  src: `${root}/transport-v2.webp`, alt: "Android prototype transport showing the Tokyo to Kanazawa rail leg, estimated duration and Not booked status",
  caption: "Android prototype",
};

export function MorroviaTransportComparison({ web }: { web: CaseStudyMedia }) {
  const gallery = [transportApp, web];
  return (
    <div className="morro-transport-pair" aria-label="Transport in the Android prototype and web beta">
      {gallery.map((item, index) => (
        <figure key={item.src}>
          <CaseStudyPreviewImage item={item} gallery={gallery} />
          <figcaption>{index === 0 ? "Android prototype" : "Web beta"}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function MorroviaAndroidStory() {
  return (
    <section id="android-prototype" aria-labelledby="morro-android-title" className="morro-android-story">
      <p className="case-detail-label font-mono">Android prototype</p>
      <h3 id="morro-android-title">From idea to itinerary<span className="text-signal">.</span></h3>
      <p className="morro-android-description">I started from an open slot so travellers don’t have to pick the day and time twice. Once an idea is saved, “Not booked” makes it clear there’s still a decision to make.</p>
      <ol className="morro-android-steps">
        {steps.map((step, index) => (
          <li key={step.src}>
            <figure>
              <CaseStudyPreviewImage item={step} gallery={steps} />
              <figcaption><span aria-hidden="true">{index + 1}.</span> {step.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <p className="morro-android-credit">Workshop imagery: <a href="https://www.viator.com/tours/Kanazawa/Gold-Leaf-crafting-in-Higashi-chayagai-Kanazawa/d4699-13441P435">Viator activity listing</a>.</p>
    </section>
  );
}

export function MorroviaAndroidWalkthrough() {
  return (
    <section id="android-demo" className="morro-android-walkthrough" aria-labelledby="morro-video-title">
      <div>
        <p className="case-detail-label font-mono">Android prototype | 28 sec</p>
        <h2 id="morro-video-title">Plan a trip through Japan.</h2>
        <p id="morro-video-description">See how you can add Kyoto to the route and save an activity to your itinerary without booking it.</p>
      </div>
      <video aria-labelledby="morro-video-title" aria-describedby="morro-video-description"
        width={780} height={1688} preload="none" controls playsInline
        poster={`${root}/walkthrough-poster.webp`}>
        <source src={`${root}/walkthrough.mp4`} type="video/mp4" />
        <a href={`${root}/walkthrough.mp4`}>Download the prototype walkthrough</a>
      </video>
    </section>
  );
}
