import Image from "next/image";

export default function Home() {
  return (
    // <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    //   <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
    //     <Image
    //       className="dark:invert"
    //       src="/next.svg"
    //       alt="Next.js logo"
    //       width={100}
    //       height={20}
    //       priority
    //     />
    //     <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
    //       <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
    //         To get started, edit the page.tsx file.
    //       </h1>
    //       <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
    //         Looking for a starting point or more instructions? Head over to{" "}
    //         <a
    //           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //           className="font-medium text-zinc-950 dark:text-zinc-50"
    //         >
    //           Templates
    //         </a>{" "}
    //         or the{" "}
    //         <a
    //           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //           className="font-medium text-zinc-950 dark:text-zinc-50"
    //         >
    //           Learning
    //         </a>{" "}
    //         center.
    //       </p>
    //     </div>
    //     <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
    //       <a
    //         className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
    //         href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         <Image
    //           className="dark:invert"
    //           src="/vercel.svg"
    //           alt="Vercel logomark"
    //           width={16}
    //           height={16}
    //         />
    //         Deploy Now
    //       </a>
    //       <a
    //         className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
    //         href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         Documentation
    //       </a>
    //     </div>
    //   </main>
    // </div>

    <main>
      <section className="bb_hero_section">

  <div className="max-w-[1440px] mx-auto">

    <div className="bb_hero_wrapper">

      {/* Left Content */}

      <div
        className="bb_hero_content"
        data-aos="fade-right"
      >

        <p className="bb_hero_label">
          GERMANY'S NURSING SHORTAGE · INDIA'S ANSWER
        </p>

        <h1 className="bb_hero_title">
          <span>Germany</span> needs
          <br />
          300,000 nurses.
          <br />
          We have them.
        </h1>

        <p className="bb_hero_desc">
          BridgeBeyond is the structured pathway connecting qualified
          Indian nurses to verified German healthcare institutions —
          with a job contract before any nurse boards a flight,
          and 12 months of support after they land.
        </p>

        <div className="bb_hero_btns">

          <button className="bb_primary_btn">
            I'm a Nurse →
          </button>

          <button className="bb_secondary_btn">
            I'm a German Employer →
          </button>

        </div>

      </div>

      {/* Right Image */}

      <div
        className="bb_hero_image_wrap"
        data-aos="fade-left"
      >

        {/* Replace with your image */}

        <img
          src="/images/hero_section_right_pic.webp"
          alt="BridgeBeyond"
          className="bb_hero_image"
        />

      </div>

    </div>

  </div>

</section>
<section className="life_salary_section pt-[0px] md:pt-[0px] lg:pt-[0px]">

  <div className="max-w-[1440px] mx-auto">

    <div className="life_salary_grid">

      {/* Left Side */}

      <div
        className="life_salary_content"
        data-aos="fade-right"
      >

        <p className="life_salary_label">
          01 &nbsp;&nbsp;—&nbsp;&nbsp; LIFE IN GERMANY
        </p>

        <h2 className="life_salary_amount">
          ₹2.8L
        </h2>

        <h3 className="life_salary_subtitle">
          monthly take-home in Year 1.
        </h3>

        <p className="life_salary_desc">
          That's roughly 6× what a BSc nurse earns in India — and it grows
          every year, reaching ₹4.9L by Year 5. Germany doesn't just pay
          more. It pays reliably, with legal protection and employer-funded
          benefits.
        </p>

        <a
          href="#"
          className="life_salary_link"
        >
          Explore Life in Germany →
        </a>

      </div>

      {/* Right Side */}

      <div
        className="life_salary_stats"
        data-aos="fade-left"
      >

        <div className="life_stat_item">

          <div className="life_stat_icon"></div>

          <div className="life_stat_content">
            <h4>Earnings</h4>

            <div className="life_stat_value">
              ₹2.8–4.9L/mo
            </div>

            <p>
              Gross €2,600–€4,500. Year 1 to Year 5 progression.
            </p>
          </div>

        </div>

        <div className="life_stat_item">

          <div className="life_stat_icon"></div>

          <div className="life_stat_content">
            <h4>Working Life</h4>

            <div className="life_stat_value">
              5 days · 8 hrs
            </div>

            <p>
              Regulated shifts. Paid overtime. No 6-day cycles.
            </p>
          </div>

        </div>

        <div className="life_stat_item">

          <div className="life_stat_icon"></div>

          <div className="life_stat_content">
            <h4>Cost of Living</h4>

            <div className="life_stat_value">
              €500–€920/mo
            </div>

            <p>
              Accommodation, food, transport, health — total.
            </p>
          </div>

        </div>

        <div className="life_stat_item border-0">

          <div className="life_stat_icon"></div>

          <div className="life_stat_content">
            <h4>Path Forward</h4>

            <div className="life_stat_value">
              5 Yrs → PR
            </div>

            <p>
              Permanent residency. Then 8 years to citizenship.
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>
    <div>
            <img
              src="/images/home_full_w.png"
              alt="Germany Life"
              className="w-full h-auto mt-1"
            />
    </div>
</section>

<section className="programme-section">
  <div className="max-w-[1440px] mx-auto px-[80px]">

    {/* Label */}
    <div className="flex items-center gap-4 mb-10">
      <span className="programme-label-box">02</span>
      <span className="programme-label-text">THE PROGRAMME</span>
    </div>

    {/* Heading */}
    <h2 className="programme-title">
      36 weeks. 4 phases.
      <br />
      A job contract before you fly.
    </h2>

    <p className="programme-desc">
      The entire programme runs in India. Language (A1 to B2), clinical culture,
      OSCE preparation, and compliance — all done before departure. You arrive in
      Germany prepared, not hoping.
    </p>

    {/* Timeline */}
    <div className="programme-timeline">
      <div className="timeline-line"></div>
      <div className="timeline-progress"></div>

      <div className="timeline-point active">
        <span className="timeline-dot"></span>
        <p>Wks 1–8</p>
      </div>

      <div className="timeline-point">
        <span className="timeline-dot"></span>
        <p>Wks 9–22</p>
      </div>

      <div className="timeline-point">
        <span className="timeline-dot"></span>
        <p>Wks 23–32</p>
      </div>

      <div className="timeline-point">
        <span className="timeline-dot"></span>
        <p>Wks 33–36</p>
      </div>
    </div>

    <p className="programme-note">
      ← Click a phase to explore its curriculum in detail
    </p>

    {/* Cards */}
    <div className="programme-card-grid">

      {/* Card 1 */}
      <div className="programme-card active-card">
        <div className="programme-tag">LANG</div>

        <h3 className="programme-number">01</h3>

        <h4 className="programme-card-title">
          Courage
        </h4>

        <p className="programme-week">
          Wks 1–8 · 144h
        </p>

        <p className="programme-card-desc">
          From silence to conversational German.
          Clinical vocabulary begins.
          A1 fluency.
        </p>

        <div className="active-line"></div>
      </div>

      {/* Card 2 */}
      <div className="programme-card">
        <div className="programme-tag">SKILL</div>

        <h3 className="programme-number">02</h3>

        <h4 className="programme-card-title">
          Competence
        </h4>

        <p className="programme-week">
          Wks 9–22 · 252h
        </p>

        <p className="programme-card-desc">
          A1 to B1. SBAR communication,
          nursing documentation,
          ward-ready vocabulary.
        </p>
      </div>

      {/* Card 3 */}
      <div className="programme-card">
        <div className="programme-tag">OSCE</div>

        <h3 className="programme-number">03</h3>

        <h4 className="programme-card-title">
          Confidence
        </h4>

        <p className="programme-week">
          Wks 23–32 · 180h
        </p>

        <p className="programme-card-desc">
          B2 mastery. OSCE workshops.
          4 mock assessments before the
          Goethe/TELC exam.
        </p>
      </div>

      {/* Card 4 */}
      <div className="programme-card">
        <div className="programme-tag">GO</div>

        <h3 className="programme-number">04</h3>

        <h4 className="programme-card-title">
          Germany Ready
        </h4>

        <p className="programme-week">
          Wks 33–36 · 72h
        </p>

        <p className="programme-card-desc">
          Not language — life.
          90-Day Integration Plan.
          Banking, housing,
          Day 1 covered.
        </p>
      </div>

    </div>
    <div
      className="programme_timeline_footer"
      data-aos="fade-up"
    >

      <button className="programme_timeline_btn">
        See the Full Programme →
      </button>

      <p>
        No fees to enquire · B2 exit only after 4 internal mock assessments
      </p>

    </div>
  </div>
</section>
<section className="reach_section">
  <div className="reach_wrapper">

    {/* Left Panel */}
    <div className="reach_left">

      <div className="reach_item">
        <div className="reach_letter">R</div>

        <div className="reach_content">
          <div className="reach_icon"></div>

          <div>
            <h3>Requirements</h3>
            <p>
              One call. We capture staffing volumes, specialty needs,
              timelines, and compliance requirements.
            </p>
          </div>
        </div>

        <span className="reach_arrow">→</span>
      </div>

      <div className="reach_item">
        <div className="reach_letter">E</div>

        <div className="reach_content">
          <div className="reach_icon"></div>

          <div>
            <h3>Equip</h3>
            <p>
              We build the candidates. A1 to B2, clinical culture,
              OSCE — entirely in India. No burden on you.
            </p>
          </div>
        </div>

        <span className="reach_arrow">→</span>
      </div>

      <div className="reach_item">
        <div className="reach_letter">A</div>

        <div className="reach_content">
          <div className="reach_icon"></div>

          <div>
            <h3>Align</h3>
            <p>
              Complete Anerkennung, Berufserlaubnis, and Skilled
              Worker Visa — owned end to end by BridgeBeyond.
            </p>
          </div>
        </div>

        <span className="reach_arrow">→</span>
      </div>

      <div className="reach_item">
        <div className="reach_letter">C</div>

        <div className="reach_content">
          <div className="reach_icon"></div>

          <div>
            <h3>Connect</h3>
            <p>
              Deployment with structure. A dedicated Relationship
              Manager for the transition from Day 1.
            </p>
          </div>
        </div>

        <span className="reach_arrow">→</span>
      </div>

      <div className="reach_item last">
        <div className="reach_letter">H</div>

        <div className="reach_content">
          <div className="reach_icon"></div>

          <div>
            <h3>Handhold</h3>
            <p>
              12 months post-arrival — integration checks,
              retention monitoring, workplace issue resolution.
            </p>
          </div>
        </div>

        <span className="reach_arrow">→</span>
      </div>

    </div>

    {/* Right Panel */}

    <div className="reach_right">

      <div className="reach_badge_wrap">
        <span className="reach_badge">03</span>
        <span className="reach_label">HIRE FROM US</span>
      </div>

      <h2 className="reach_title">
        B2-certified. OSCE-cleared.
        <br />
        Culture-ready. 12 months
        <br />
        support.
      </h2>

      <p className="reach_desc">
        No placement fee until you have reviewed shortlists,
        conducted interviews, and issued conditional contracts.
        Zero financial risk in assessing BridgeBeyond as a partner.
      </p>

      <div className="reach_stats">

        <div className="reach_stat_card">
          <h4>B2 Certified</h4>
          <p>every candidate before departure</p>
        </div>

        <div className="reach_stat_card">
          <h4>No fee until hire</h4>
          <p>zero upfront financial risk</p>
        </div>

        <div className="reach_stat_card">
          <h4>12 Months RM</h4>
          <p>dedicated post-arrival support</p>
        </div>

      </div>

      <a href="#" className="reach_link">
        Request a Consultation →
      </a>

    </div>

  </div>
</section>
<section className="home_founder_promise_section">

  <div className="founder_promise_container">

    {/* Label */}

    <div className="founder_promise_label_wrap">
      <span className="founder_promise_badge">04</span>
      <span className="founder_promise_label">
        ABOUT BRIDGEBEYOND
      </span>
    </div>

    {/* Founder Avatar */}

    <div className="founder_avatar_wrap">

      <div className="founder_avatar">
        <img
              src="/images/girsh.png"
              alt="Germany Life"
              className="w-full h-auto mt-1"
            />
      </div>

      <div className="founder_line"></div>

    </div>

    {/* Quote */}

    <div className="founder_quote_wrap">

      <h2 className="founder_quote">
        "We will not place a single nurse in Germany
        without a signed employment contract in
        their hands first. That is not a policy. It is a
        promise."
      </h2>

      <p className="founder_name">
        — Girish Singhania, Founder & CEO, BridgeBeyond
      </p>

    </div>

    {/* Divider */}

    <div className="founder_divider"></div>

    {/* Stats */}

    <div className="founder_stats_grid">

      <div className="founder_stat_card">
        <h3>16 Years</h3>
        <p>
          Workforce development infrastructure, via
          EduBridge (est. 2009)
        </p>
      </div>

      <div className="founder_stat_card">
        <h3>3 Lakh+</h3>
        <p>
          Candidates trained and placed across India
        </p>
      </div>

      <div className="founder_stat_card">
        <h3>NSDC & MEA</h3>
        <p>
          Registered — compliant on India and Germany
          sides
        </p>
      </div>

    </div>

    {/* Link */}

    <div className="founder_story_wrap">
      <a href="#" className="founder_story_link">
        Our Story →
      </a>
    </div>

  </div>

</section>
<section className="homepage_cta_section">
  <div className="max-w-[1440px] mx-auto px-5 lg:px-[80px]">

    <div className="text-center max-w-[900px] mx-auto">

      {/* Heading */}

      <h2 className="homepage_cta_title">
        India's most structured pathway to
        <br />
        Germany.
      </h2>

      {/* Description */}

      <p className="homepage_cta_desc">
        For nurses. For hospitals. No shortcuts on preparation.
        No compromise on ethics.
      </p>

      {/* Buttons */}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

        <button className="homepage_cta_primary">
          I'm a Nurse — Begin My Journey →
        </button>

        <button className="homepage_cta_secondary">
          I'm a German Employer →
        </button>

      </div>

      {/* Footer Text */}

      <div className="homepage_cta_footer">
        <span>bridgebeyond.in</span>

        <span className="footer_dot">·</span>

        <span>contact@bridgebeyond.in</span>

        <span className="footer_dot">·</span>

        <span>No fees to enquire</span>
      </div>

    </div>

  </div>
</section>
    </main>
  );
}
