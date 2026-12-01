import { Container } from "@/components/ui";
import { PictureFill } from "@/components/OptimizedImage";
import { processSteps } from "@/lib/data";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

export function HomeProcess() {
  return (
    <section className="qx-process" aria-labelledby="process-heading">
      <div className="qx-process__media" aria-hidden="true">
        <PictureFill
          base="/images/hero-cloud"
          alt=""
          sizes="100vw"
          responsive
          width={1600}
          height={1067}
          className="qx-process__photo"
        />
        <video
          className="qx-process__video"
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          poster="/images/hero-cloud-1200.webp"
        >
          <source src="/videos/process-ambient.mp4" type="video/mp4" />
        </video>
        <div className="qx-process__veil" />
      </div>

      <Container className="qx-process__inner">
        <FadeIn>
          <p className="qx-kicker qx-kicker--light">Process</p>
          <h2 id="process-heading" className="qx-title qx-title--light">
            A written process, not a slogan
          </h2>
          <p className="qx-lead qx-lead--light">
            From the first conversation to handover, each step stays tied to what you put in writing — and nothing is
            implied beyond that.
          </p>
        </FadeIn>

        <Stagger className="qx-process__list">
          {processSteps.map((step, index) => (
            <StaggerItem key={step.title}>
              <article className="qx-process__step">
                <span className="qx-process__num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
