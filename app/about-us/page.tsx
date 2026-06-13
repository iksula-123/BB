"use client";
import { Check } from "lucide-react";
import Link from "next/link";


export default function AboutUs() {
  return (
    <main>
        <section className="about_bb_section py-[40px] md:py-[80px] lg:py-[80px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Icon */}

    <div
      className="about_bb_icon_wrap"
      data-aos="zoom-in"
    >
      <div className="about_bb_icon_circle">

        {/* Replace with your actual image */}

        <img
          src="/images/bb.png"
          alt="BridgeBeyond"
          className="about_bb_icon"
        />

      </div>
    </div>

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
      data-aos-delay="100"
    >

      <p className="about_bb_label">
        ABOUT BRIDGEBEYOND
      </p>

      <h2 className="about_bb_title">
        Built on a Promise. Guided by
        <br />
        Ethics. Anchored in India.
      </h2>

      <p className="about_bb_desc">
        BridgeBeyond is India's most structured healthcare mobility partner for
        Europe. We connect qualified Indian nurses with verified German
        healthcare institutions — with a commitment to ethics, transparency,
        and long-term outcomes.
      </p>

    </div>

    {/* Stats */}

    <div
      className="about_bb_stats"
      data-aos="fade-up"
      data-aos-delay="200"
    >

      <div className="about_bb_stat">

        <h3>16+</h3>

        <p>
          Years of workforce development (via EduBridge, founded 2009)
        </p>

      </div>

      <div className="about_bb_stat">

        <h3>3 Lakh+</h3>

        <p>
          Candidates trained and placed by the EduBridge group
        </p>

      </div>

      <div className="about_bb_stat">

        <h3>100+</h3>

        <p>
          Operational locations across India in the EduBridge network
        </p>

      </div>

      <div className="about_bb_stat">

        <h3>50+</h3>

        <p>
          Enterprise clients including JP Morgan, Infosys, Standard Chartered
        </p>

      </div>

    </div>

  </div>

</section>

<section className="our_story_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="our_story_label">
        OUR STORY
      </p>

      <h2 className="our_story_title">
        We didn't start with a business plan. We started with a
        <br />
        question.
      </h2>
    </div>

    {/* Content */}

    <div className="our_story_content">

      {/* Left Side */}

      <div
        className="our_story_left"
        data-aos="fade-right"
      >

        <p>
          India has over 3.3 million registered nurses — one of the largest qualified nursing
          workforces in the world. Germany has over 300,000 unfilled nursing positions and a
          government that has passed two successive laws to make it easier for international nurses
          to work. The structural fit is obvious. The question was: why wasn't it working at scale?
        </p>

        <p>
          The answer was not a shortage of willing candidates or willing employers. It was a
          shortage of a partner who took full responsibility for the journey from both ends
          simultaneously. Agencies placed candidates and moved on. Nobody owned the whole thing.
        </p>

        <p>
          BridgeBeyond was built to be that partner. We own the sourcing, the training, the
          compliance, the visa, the pre-departure preparation, and the first 12 months after
          arrival — because the alternative is a nurse who boards a flight unprepared and goes
          home in three months. That outcome fails everyone.
        </p>

      </div>

      {/* Right Side Timeline */}

      <div
        className="our_story_timeline"
        data-aos="fade-left"
      >

        <div className="timeline_item">

          <div className="timeline_dot"></div>

          <div className="timeline_content">
            <h4>2009</h4>
            <h5>EduBridge Founded</h5>
            <p>
              NSDC-registered workforce development organisation founded
            </p>
          </div>

        </div>

        <div className="timeline_item">

          <div className="timeline_dot"></div>

          <div className="timeline_content">
            <h4>2024</h4>
            <h5>BridgeBeyond Launched</h5>
            <p>
              International healthcare mobility initiative begins India–Germany
            </p>
          </div>

        </div>

        <div className="timeline_item">

          <div className="timeline_dot"></div>

          <div className="timeline_content">
            <h4>2025</h4>
            <h5>First Germany Pilot</h5>
            <p>
              First cohort of nurses trained and placed with German partners
            </p>
          </div>

        </div>

        <div className="timeline_item">

          <div className="timeline_dot"></div>

          <div className="timeline_content">
            <h4>2026 →</h4>
            <h5>Netherlands • Belgium • Japan</h5>
            <p>
              Expansion to additional destination markets — in progress
            </p>
          </div>

        </div>

      </div>

    </div>

    {/* Foundation Box */}

    <div
      className="foundation_box"
      data-aos="fade-up"
    >

      <h3>The EduBridge Foundation</h3>

      <p>
        BridgeBeyond is the international healthcare mobility initiative of EduBridge Learning Pvt.
        Ltd. — one of India's largest workforce development organisations, founded 2009,
        NSDC-registered. EduBridge has trained and placed over 3 lakh candidates across 100+
        locations. Enterprise clients include JP Morgan, Standard Chartered, Infosys, and
        Capgemini.
      </p>

      <p>
        Sixteen years of building candidate pipelines at scale. Established networks across nursing
        colleges in Maharashtra and beyond. A track record of employer trust that no start-up can
        manufacture. BridgeBeyond is not a new idea with new people.
      </p>

    </div>

  </div>

</section>
<section className="mission_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="mission_label">
        MISSION, VISION & VALUES
      </p>
    </div>

    {/* Mission & Vision */}

    <div className="mission_top_grid">

      <div
        className="mission_dark_card"
        data-aos="fade-right"
      >

        <p className="mission_card_label">
          OUR MISSION
        </p>

        <p className="mission_dark_text">
          To be Europe's most trusted partner for internationally sourced
          healthcare talent — setting the standard for ethical recruitment,
          professional preparation, and long-term workforce integration.
        </p>

      </div>

      <div
        className="mission_dark_card"
        data-aos="fade-left"
      >

        <p className="mission_card_label">
          OUR VISION
        </p>

        <p className="mission_dark_text">
          A world where a qualified nurse from India can build a stable,
          respected, long-term career in European healthcare — and where the
          communities she serves are better for her presence.
        </p>

      </div>

    </div>

    {/* Values Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <h2 className="values_title">
        Our Five Values
      </h2>
    </div>

    {/* Values Cards */}

    <div className="values_grid">

      <div
        className="value_card"
        data-aos="fade-up"
      >
        <h3>Ethics First</h3>

        <p>
          We do not place nurses who are not ready. We do not make promises we
          cannot keep. We do not take money from candidates before they have a
          job.
        </p>
      </div>

      <div
        className="value_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <h3>Candidate Welfare</h3>

        <p>
          A nurse who leaves Germany in Month 3 has been failed — by someone.
          We accept that it may have been us, and we build systems to prevent it.
        </p>
      </div>

      <div
        className="value_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h3>Employer Trust</h3>

        <p>
          We earn an employer's second batch by delivering on the first.
          No relationship exists without performance.
        </p>
      </div>

      <div
        className="value_card"
        data-aos="fade-up"
      >
        <h3>Operational Precision</h3>

        <p>
          Compliance, documentation, timelines, and communication are not
          back-office functions. They are the product.
        </p>
      </div>

      <div
        className="value_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <h3>Retention Over Throughput</h3>

        <p>
          Our success metric is not how many nurses we deploy. It is how many
          are still working in German healthcare at Month 12.
        </p>
      </div>

    </div>

  </div>

</section>

<section className="difference_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="difference_label">
        THE BRIDGEBEYOND DIFFERENCE
      </p>

      <h2 className="difference_title">
        What makes us different from a typical recruiter?
      </h2>
    </div>

    {/* Cards */}

    <div className="difference_cards">

      <div
        className="difference_card"
        data-aos="fade-up"
      >
        <div className="difference_number">1</div>

        <div className="difference_content">
          <h3>
            We own the supply side — we don't just find candidates, we build
            them.
          </h3>

          <p>
            Most recruiters search for candidates who already speak German.
            We start earlier. Our 36-week VOICE for German™ programme takes a
            BSc nurse from A1 to B2 — with clinical communication fluency,
            cultural readiness, and three certifications — before she boards
            any flight. The product we deliver to German employers is not a
            person. It is a prepared professional.
          </p>
        </div>
      </div>

      <div
        className="difference_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="difference_number">2</div>

        <div className="difference_content">
          <h3>
            We are compliance-first, not placement-first.
          </h3>

          <p>
            Every stage of our process — sourcing, screening, training,
            Anerkennung, visa, pre-departure, post-arrival — is owned by
            BridgeBeyond. We speak the regulatory language of both India
            (NSDC, MEA) and Germany (BA, Regierungspräsidium,
            Fachkräfteeinwanderungsgesetz). Non-compliant placements create
            reputational and legal risk for employers. We do not create that
            risk.
          </p>
        </div>
      </div>

      <div
        className="difference_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="difference_number">3</div>

        <div className="difference_content">
          <h3>
            Deployment is not the finish line. Retention is.
          </h3>

          <p>
            The standard in international nursing recruitment: a placement fee
            paid when a nurse arrives. The incentive is to place as many nurses
            as possible — not to ensure they stay. Our 24-week post-arrival
            support programme (RM contact, integration coaching,
            discrimination readiness, Brücke peer network) is not an add-on.
            Deployment without retention is not a service. It is a transaction.
          </p>
        </div>
      </div>

      <div
        className="difference_card"
        data-aos="fade-up"
      >
        <div className="difference_number">4</div>

        <div className="difference_content">
          <h3>
            We recruit ethically, because the alternative destroys the
            pipeline.
          </h3>

          <p>
            Exploitative fees, false promises, and poorly prepared candidates
            are not just moral failures — they are commercial failures. A
            German employer who has a bad experience with Indian nurses closes
            the door for every Indian nurse who comes after. We recruit
            ethically because it is right, and because it is the only way to
            build a business that lasts.
          </p>
        </div>
      </div>

      <div
        className="difference_card"
        data-aos="fade-up"
      >
        <div className="difference_number">5</div>

        <div className="difference_content">
          <h3>
            We are built on 16 years of proven workforce delivery
            infrastructure.
          </h3>

          <p>
            BridgeBeyond is not a start-up with an idea. It is the
            international healthcare mobility initiative of EduBridge — over 3
            lakh candidates trained and placed, 100+ locations, enterprise
            clients including JP Morgan, Standard Chartered, and Infosys. The
            infrastructure powering BridgeBeyond has been stress-tested for over
            a decade.
          </p>
        </div>
      </div>

    </div>

  </div>

</section>



<section className="ethics_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="ethics_label">
        ETHICS & COMPLIANCE
      </p>

      <h2 className="ethics_title">
        We have never needed to hide anything. We never will.
      </h2>

      <p className="ethics_desc">
        Ethical recruitment is not a badge we wear for marketing. It is a
        structural constraint built into every stage of how BridgeBeyond
        operates. Candidates who are exploited do not stay in Germany.
        Employers who are misled do not hire again. Our ethics are our
        business model.
      </p>
    </div>

    {/* Cards */}

    <div className="ethics_grid">

      {/* Candidates */}

      <div
        className="ethics_card"
        data-aos="fade-right"
      >

        <h3>What We Commit to Candidates</h3>

        <ul>

          <li>
            <Check size={18} />
            No fees before your employer says yes — not even ₹10
          </li>

          <li>
            <Check size={18} />
            Complete programme fee transparency — no hidden charges
          </li>

          <li>
            <Check size={18} />
            A signed employment contract before you board any flight
          </li>

          <li>
            <Check size={18} />
            Honest eligibility assessment — we tell you directly if you don't qualify
          </li>

          <li>
            <Check size={18} />
            Named Relationship Manager on WhatsApp from Day 1 in Germany
          </li>

          <li>
            <Check size={18} />
            Protection under WHO Global Code of Practice on International Recruitment
          </li>

          <li>
            <Check size={18} />
            The right to reject any employer offer — no coercive pressure
          </li>

          <li>
            <Check size={18} />
            Your documents and data handled under GDPR standards
          </li>

        </ul>

      </div>

      {/* Employers */}

      <div
        className="ethics_card"
        data-aos="fade-left"
      >

        <h3>What We Commit to Employers</h3>

        <ul>

          <li>
            <Check size={18} />
            NSDC Registered — Government of India Skill Development Partner
          </li>

          <li>
            <Check size={18} />
            MEA Recognised Recruiter — licensed for international placement
          </li>

          <li>
            <Check size={18} />
            WHO Ethical Recruitment compliant — Global Code of Practice in full
          </li>

          <li>
            <Check size={18} />
            German Federal Employment Agency (BA) rules and GAV tariff aligned
          </li>

          <li>
            <Check size={18} />
            Anerkennung managed per Regierungspräsidium requirements
          </li>

          <li>
            <Check size={18} />
            Skilled Worker Visa always compliant
          </li>

          <li>
            <Check size={18} />
            GDPR compliant — all candidate and employer data under EU standards
          </li>

          <li>
            <Check size={18} />
            DigiLocker-verified candidate credentials — no document fraud
          </li>

        </ul>

      </div>

    </div>

    {/* Bottom Badges */}

    <div className="ethics_badges">

      <div className="ethics_badge">
        <h4>NSDC Registered</h4>
        <p>Govt. of India Partner</p>
      </div>

      <div className="ethics_badge">
        <h4>MEA Recognised</h4>
        <p>MEA Licence Holder</p>
      </div>

      <div className="ethics_badge">
        <h4>WHO Ethical Recruitment</h4>
        <p>Global Code of Practice</p>
      </div>

      <div className="ethics_badge">
        <h4>Goethe & TELC Aligned</h4>
        <p>Official Exam Standards</p>
      </div>

      <div className="ethics_badge">
        <h4>GDPR Compliant</h4>
        <p>EU Data Protection</p>
      </div>

      <div className="ethics_badge">
        <h4>Verified German Network</h4>
        <p>Employer-Matched Only</p>
      </div>

    </div>

  </div>

</section>

<section className="founder_promise_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Section Label */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="founder_promise_label">
        FOUNDER'S PROMISE
      </p>
    </div>

    {/* Card */}

    <div
      className="founder_promise_card"
      data-aos="fade-up"
      data-aos-delay="100"
    >

      {/* Founder Initials */}

      <div className="founder_avatar">
          <img
          src="/images/girsh.png"
          alt="Germany Life"
          className=""
        />
      </div>

      {/* Content */}

      <div className="founder_content">

        <div className="founder_line"></div>

        <h2 className="founder_quote">
          "We will not place a single nurse in Germany
          without a signed employment contract in
          their hands first. That is not a policy. It is a
          promise."
        </h2>

        <p className="founder_name">
          — Girish Singhania, Founder & CEO, BridgeBeyond
        </p>

        <p className="founder_desc">
          When I started BridgeBeyond, I had seen what happened to Indian
          nurses who went abroad through agents who stopped caring after
          placement. They arrived unprepared, isolated, and often home
          within months. We built BridgeBeyond to be the system India's
          nursing community deserves — structured, honest, and present
          for the long term.
        </p>

      </div>

    </div>

  </div>

</section>
<section className="team_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="team_label">
        THE TEAM
      </p>

      <h2 className="team_title">
        The people who make the promise real.
      </h2>

      <p className="team_desc">
        BridgeBeyond is a team of specialists who have each built careers at the
        intersection of people, process, and purpose. We are practitioners who
        chose healthcare recruitment deliberately.
      </p>
    </div>

    {/* Team Grid */}

    <div className="team_grid">

      {/* Card 1 */}

      <div className="team_card" data-aos="fade-up">

        <div className="team_avatar">
             <img
          src="/images/girsh.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Girish Singhania</h3>

        <h4>Founder & CEO</h4>

        <p>
          An entrepreneur with 15+ years across Education, FMCG and Financial
          Services. Girish founded BridgeBeyond with the conviction that Indian
          nurses deserve a pathway to Europe that is honest, structured, and
          human-led.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/girishsinghania/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

      {/* Card 2 */}

      <div className="team_card" data-aos="fade-up" data-aos-delay="100">

        <div className="team_avatar">
             <img
          src="/images/prakarsh.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Prakarsh Jain</h3>

        <h4>Head of Finance</h4>

        <p>
          A Chartered Accountant with expertise in fund management, strategic
          planning, and operational controls. Prakarsh ensures every financial
          commitment BridgeBeyond makes is honoured with precision.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/prakarshsjain/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

      {/* Card 3 */}

      <div className="team_card" data-aos="fade-up" data-aos-delay="200">

        <div className="team_avatar">
             <img
          src="/images/lovina.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Lovina Anthony</h3>

        <h4>Head of Product & Learning Solutions</h4>

        <p>
          Lovina architects the capability backbone behind BridgeBeyond —
          learning design, delivery standards, trainer certification, and
          platforms.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/lovina-anthony/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

      {/* Card 4 */}

      <div className="team_card" data-aos="fade-up">

        <div className="team_avatar">
             <img
          src="/images/maya.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Maya Gupta</h3>

        <h4>Head of Strategic Partnerships</h4>

        <p>
          An expert in building alliances across European healthcare
          institutions and Indian skill ecosystems. Maya's work creates the
          employer relationships that determine which candidates get placed.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/maya-gupta-1632075/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

      {/* Card 5 */}

      <div className="team_card" data-aos="fade-up" data-aos-delay="100">

        <div className="team_avatar">
             <img
          src="/images/piyush.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Piyush Dhiman</h3>

        <h4>Business Head</h4>

        <p>
          A business strategist with 14+ years across banking and education.
          Piyush leads BridgeBeyond's international expansion — identifying new
          employer partnerships and optimising candidate movement.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/piyussh-diman-2650b521/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

      {/* Card 6 */}

      <div className="team_card" data-aos="fade-up" data-aos-delay="200">

        <div className="team_avatar">
             <img
          src="/images/parth.png"
          alt="Germany Life"
          className=""
        />
        </div>

        <h3>Parth Thakar</h3>

        <h4>Business Head</h4>

        <p>
          A Senior Management Executive with 13+ years across Sales,
          Marketing, and Training & Development. Parth leads BridgeBeyond's
          outreach strategy.
        </p>

        <Link 
          className="linkedin_btn"                
          href="https://www.linkedin.com/in/parththakar/"
          target="_blank"
        >
          In LinkedIn →
        </Link>

      </div>

    </div>

  </div>

</section>
<section className="recognition_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div className="text-center" data-aos="fade-up">

      <p className="recognition_label">
        RECOGNITIONS & ASSOCIATIONS
      </p>

      <h2 className="recognition_title">
        Recognised by the institutions that matter.
      </h2>

    </div>

    {/* Recognition Cards */}

    <div className="recognition_grid">

      <div className="recognition_card" data-aos="fade-up">
        <span className="recognition_badge">NSDC</span>

        <h3>National Skill Development Corporation</h3>

        <p>
          Government of India Skill Development Partner.
          NSDC-registered programme aligned with Skill India Mission.
        </p>
      </div>

      <div className="recognition_card" data-aos="fade-up" data-aos-delay="100">
        <span className="recognition_badge">MEA</span>

        <h3>Ministry of External Affairs</h3>

        <p>
          Registered Recruiter under the MEA. Legally licensed for
          international placement of Indian workers.
        </p>
      </div>

      <div className="recognition_card" data-aos="fade-up" data-aos-delay="200">
        <span className="recognition_badge">WHO</span>

        <h3>Global Code of Practice</h3>

        <p>
          International recruitment conducted per WHO Global Code of Practice
          on International Recruitment of Health Personnel.
        </p>
      </div>

      <div className="recognition_card" data-aos="fade-up">
        <span className="recognition_badge">Skill India</span>

        <h3>Government of India</h3>

        <p>
          Aligned with the Government of India's mission to develop and deploy
          skilled professionals internationally.
        </p>
      </div>

      <div className="recognition_card" data-aos="fade-up" data-aos-delay="100">
        <span className="recognition_badge">Goethe & TELC</span>

        <h3>Language Certification Bodies</h3>

        <p>
          Language training and assessment aligned with Goethe-Institut and
          TELC — the two recognised international German language certification bodies.
        </p>
      </div>

      <div className="recognition_card" data-aos="fade-up" data-aos-delay="200">
        <span className="recognition_badge">EduBridge</span>

        <h3>EduBridge Learning Pvt. Ltd.</h3>

        <p>
          Founded 2009 · NSDC Registered · 3 Lakh+ candidates placed ·
          100+ locations · Enterprise clients: JP Morgan, Infosys,
          Standard Chartered.
        </p>
      </div>

    </div>

    {/* Award Banner */}

    <div
      className="recognition_award"
      data-aos="fade-up"
    >

      <div className="recognition_award_logo">

        <div className="award_40">
          <span>40</span>
          <small>UNDER 40</small>
        </div>

      </div>

      <div className="recognition_award_content">

        <h3>Times 40 Under 40</h3>

        <p>
          Girish Singhania, Founder & CEO, EduBridge Learning Pvt. Ltd.
          — Conferred by the Times Group to recognise India's top young
          leaders, entrepreneurs, and changemakers under forty.
          Girish was felicitated on stage by Rakul Preet Singh at a
          ceremony in 2023 at Hotel Four Seasons Embassy One, Bengaluru.
        </p>

        <span>
          Times Group · 2023 · Bengaluru
        </span>

      </div>

    </div>

  </div>

</section>
<section className="final_cta_section py-[32px] md:py-[80px] lg:py-[100px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    <div className="final_cta_grid">

      {/* Healthcare Employers */}

      <div
        className="final_cta_card"
        data-aos="fade-right"
      >

        <p className="final_cta_label">
          FOR HEALTHCARE EMPLOYERS
        </p>

        <h2 className="final_cta_title">
          Ready to build a sustainable
          nursing pipeline?
        </h2>

        <p className="final_cta_desc">
          Start with a 30-minute conversation. No commitment required.
        </p>

        <button className="final_cta_primary_btn">
          Request a Consultation →
        </button>

      </div>

      {/* Nurses */}

      <div
        className="final_cta_card"
        data-aos="fade-left"
      >

        <p className="final_cta_label">
          FOR NURSES
        </p>

        <h2 className="final_cta_title">
          Ready to start your journey to
          Germany?
        </h2>

        <p className="final_cta_desc">
          No fees to enquire. No pressure. Just clarity about your pathway.
        </p>

        <button className="final_cta_secondary_btn">
          Begin Your Journey →
        </button>

      </div>

    </div>

  </div>

</section>

    </main>
  )
}