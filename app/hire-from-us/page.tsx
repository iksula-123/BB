"use client";
import { Check } from "lucide-react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Users,
  Award,
  Clock3,
  BriefcaseMedical,
} from "lucide-react";

export default function HireFromUsPage() {
   const [openIndex, setOpenIndex] = useState(0);
   const faqs = [
    {
      question:
        "Q: What German language level will candidates have on arrival?",
      answer:
        "Every BridgeBeyond candidate arrives with Goethe or TELC B2 — the full professional readiness level. Beyond the certificate, every candidate has passed our VOICE for German™ clinical communication assessment, testing ward-readiness — not just exam performance.",
    },
    {
      question:
        "Q: How long from signing a partnership agreement to first deployment?",
      answer:
        "Approximately 14–18 months. Language training (36 weeks) is the longest phase. Compliance and visa processing run in parallel during the final 2–5 months. We plan timelines precisely at the outset.",
    },
    {
      question:
        "Q: What is the minimum hiring volume for a pilot batch?",
      answer:
        "Pilot batches typically begin at 10–20 candidates — allowing both parties to prove the model before scaling to larger cohorts or multiple facilities.",
    },
    {
      question:
        "Q: How does the Anerkennung process work and who manages it?",
      answer:
        "BridgeBeyond manages the complete Anerkennung application with the Regierungspräsidium in your Bundesland. We prepare all documentation, manage certified translations, and coordinate Kenntnisprüfung or Anpassungslehrgang if required.",
    },
    {
      question:
        "Q: What if a candidate does not integrate well or leaves early?",
      answer:
        "Our 12-month post-arrival support addresses this. Our Relationship Manager identifies integration challenges before they become resignations. Retention is our measure of success — not placement numbers.",
    },
    {
      question:
        "Q: Can you scale across multiple facilities or locations?",
      answer:
        "Yes. Once the pilot is proven, we build dedicated pipelines for larger cohorts across multiple facilities. German hospital groups with facilities in multiple Bundesländer are a good fit.",
    },
  ];


  const stats = [
    {
      number: "300,000+",
      text: "Nursing positions unfilled in Germany",
      icon: <BriefcaseMedical size={24} />,
    },
    {
      number: "16,600+",
      text: "Indian nurses in German healthcare",
      icon: <Users size={24} />,
    },
    {
      number: "B2 Certified",
      text: "Every candidate before departure",
      icon: <Award size={24} />,
    },
    {
      number: "12 Months",
      text: "Post-arrival support included",
      icon: <Clock3 size={24} />,
    },
  ];

  const indiaStats = [
    {
      number: "3.3M+",
      text: "Registered nurses in India",
    },
    {
      number: "150,000+",
      text: "New nursing graduates per year",
    },
    {
      number: "16,600+",
      text: "Indian nurses already in Germany",
    },
    {
      number: "Bilateral MoU",
      text: "India-Germany placement agreement",
    },
  ];

  return (
    <main>

      {/* HERO */}

    <section className="hire_hero_section py-[32px] md:py-[80px] bg-[#001E54]">

      <div className="max-w-[1200px] mx-auto px-2 md:px-0">

        <div className="flex flex-col lg:flex-row gap-12 items-center">

          {/* LEFT CONTENT */}

          <div className="flex-1 hire_hero_content"
            data-aos="fade-right"
          >

            <p className="hire_hero_label">
              FOR HEALTHCARE EMPLOYERS · GERMANY
            </p>

            <h1 className="hire_hero_title">
              <span>Germany</span> Is Running Out
              <br />
              of Nurses.
              <br />
              We Have the Answer.
            </h1>

            <p className="hire_hero_desc">
              BridgeBeyond is an end-to-end Indian nursing placement
              partner for German healthcare institutions. We source,
              screen, train to B2, manage all compliance, and support
              every nurse for 12 months after they arrive.
              You focus on patient care. We handle everything else.
            </p>

            <button className="hire_hero_btn">
              Request a Consultation →
            </button>

            <p className="hire_hero_note">
              No placement fee until you decide to hire.
              No risk to your budget before you have interviewed and approved candidates.
            </p>

          </div>

          {/* RIGHT IMAGE */}

          <div className="flex-1 hire_hero_image_wrapper"
            data-aos="fade-left">

            <img
              src="/images/hire_from_us.png"
              alt="German Nurse"
              className="hire_hero_image"
            />

          </div>

        </div>

      </div>

    </section>

      {/* STATS */}
      <section className="hire_stats_section py-8 bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

      <div className="hire_stats_card">
        <h3>300,000+</h3>
        <p>Nursing positions unfilled in Germany</p>
      </div>

      <div className="hire_stats_card">
        <h3>16,600+</h3>
        <p>Indian nurses in German healthcare</p>
      </div>

      <div className="hire_stats_card">
        <h3>B2 Certified</h3>
        <p>Every candidate before departure</p>
      </div>

      <div className="hire_stats_card">
        <h3>12 Months</h3>
        <p>Post-arrival support included</p>
      </div>

    </div>

  </div>

</section>

      {/* CHALLENGE SECTION */}

<section className="hire_challenge_section py-[32px] md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="hire_challenge_label">
        THE CHALLENGE
      </p>

      <h2 className="hire_challenge_title">
        The shortage is structural. Domestic hiring cannot close this gap.
      </h2>

    </div>

    {/* Content */}

    <div className="grid lg:grid-cols-2 gap-16 mt-16 items-start">

      {/* Left Content */}

      <div
        className="hire_challenge_content"
        data-aos="fade-right"
      >

        <p>
          Germany has over 300,000 unfilled nursing positions today.
          By 2030, that number grows to 4 million across Europe.
          Domestic training pipelines cannot keep pace.
          The demographic mathematics do not allow a domestic solution.
        </p>

        <p>
          International recruitment is not a stop-gap —
          it is the structural answer the German government has already accepted.
          The Skilled Immigration Act (2023, reformed 2024) was passed
          specifically to accelerate pathways for qualified nurses from outside the EU.
        </p>

      </div>

      {/* Right Cards */}

      <div
        className="space-y-4"
        data-aos="fade-left"
      >

        <div className="hire_challenge_card">

          <h3>4 Million</h3>

          <p>
            Healthcare worker shortfall projected across Europe by 2030
          </p>

          <span>
            Source: European Commission, 2024
          </span>

        </div>

        <div className="hire_challenge_card">

          <h3>22,425</h3>

          <p>
            Nursing Anerkennung applications in Germany in 2024
          </p>

          <span>
            Source: German Federal Employment Agency
          </span>

        </div>

        <div className="hire_challenge_card">

          <h3>~50%</h3>

          <p>
            Growth in Indian nursing recognition applications,
            Germany YoY 2024
          </p>

          <span>
            Source: Destatis / GIZ Triple Win
          </span>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* CHALLENGE */}

      {/* WHY INDIA SECTION */}

<section className="hire_why_india_section py-[32px] md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="hire_why_india_label">
        WHY INDIA
      </p>

      <h2 className="hire_why_india_title">
        India: the only source country that can deliver at scale.
      </h2>

      <p className="hire_why_india_desc">
        India produces more nurses annually than most European countries have in total.
        Indian nursing education is conducted in English — making candidates uniquely
        positioned among international talent pools. 16,600 Indian nurses are already
        working in German healthcare today.
      </p>

    </div>

    {/* Cards */}

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

      <div
        className="hire_why_india_card"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <h3>3.3M+</h3>
        <p>
          Registered nurses
          <br />
          in India
        </p>
      </div>

      <div
        className="hire_why_india_card"
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <h3>150,000+</h3>
        <p>
          New nursing
          <br />
          graduates per year
        </p>
      </div>

      <div
        className="hire_why_india_card"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <h3>16,600+</h3>
        <p>
          Indian nurses
          <br />
          already in Germany
        </p>
      </div>

      <div
        className="hire_why_india_card"
        data-aos="zoom-in"
        data-aos-delay="400"
      >
        <h3>Bilateral MoU</h3>
        <p>
          India–Germany placement
          <br />
          agreement — signed & operational
        </p>
      </div>

    </div>

  </div>

</section>

     

    {/* REACH PROCESS */}

<section className="hire_reach_section py-[32px] md:py-[80px]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div className="text-center">

      <p className="hire_reach_label">
        THE BRIDGEBEYOND METHOD
      </p>

      <h2 className="hire_reach_title">
        The R.E.A.C.H. Process™
      </h2>

      <p className="hire_reach_desc">
        How European organisations R.E.A.C.H. across borders to find the right
        talent — through BridgeBeyond.
      </p>

    </div>

    {/* REACH CARDS */}

    <div className="hire_reach_cards">

      <div className="hire_reach_card">
        <div className="hire_reach_icon">R</div>
        <h3>Requirements</h3>
        <p>
          We begin with yours. Staffing volumes, timelines, specialty
          requirements, compliance specifications — captured precisely before any
          sourcing begins.
        </p>
      </div>

      <div className="hire_reach_card">
        <div className="hire_reach_icon">E</div>
        <h3>Equip</h3>
        <p>
          We build the candidates. Language (A1–B2), clinical orientation,
          cultural readiness — delivered entirely in India, without your
          operational involvement.
        </p>
      </div>

      <div className="hire_reach_card">
        <div className="hire_reach_icon">A</div>
        <h3>Align</h3>
        <p>
          We manage all compliance. Anerkennung, Berufserlaubnis, document
          verification, and EU visa processing — fully handled end to end.
        </p>
      </div>

      <div className="hire_reach_card">
        <div className="hire_reach_icon">C</div>
        <h3>Connect</h3>
        <p>
          We deploy with structure. A dedicated Relationship Manager ensures a
          smooth, supported transition from day one.
        </p>
      </div>

      <div className="hire_reach_card">
        <div className="hire_reach_icon">H</div>
        <h3>Handhold</h3>
        <p>
          We stay engaged. 12-month post-placement support covering workplace
          integration, retention, and long-term continuity of care.
        </p>
      </div>

    </div>

    <p className="hire_reach_note">
      Not every engagement needs to begin at R and end at H.
      BridgeBeyond works full-pipeline or at specific stages —
      compliance, language training, or post-placement retention.
      You define the scope; we deliver within it.
    </p>

    {/* TABLE */}

    <h2 className="hire_reach_table_title">
      What Your Team Does vs. What We Handle
    </h2>

    <div className="hire_reach_table_wrapper">

      <table className="hire_reach_table">

        <thead>
          <tr>
            <th>What Your Organisation Does</th>
            <th>What BridgeBeyond Handles</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>Share staffing requirements (one briefing call)</td>
            <td>✓ Candidate sourcing from our pre-screened pool</td>
          </tr>

          <tr>
            <td>Review shortlist & conduct 2–3 interviews (online, in German)</td>
            <td>✓ Full 36-week language and clinical readiness programme (A1–B2)</td>
          </tr>

          <tr>
            <td>Issue conditional employment contract</td>
            <td>✓ Goethe / TELC B2 exam preparation and first-attempt fee</td>
          </tr>

          <tr>
            <td>Arrange subsidised accommodation</td>
            <td>✓ Complete Anerkennung application and follow-up</td>
          </tr>

          <tr>
            <td>Standard workplace onboarding on Day 1</td>
            <td>✓ Skilled Worker Visa processing — documentation to approval</td>
          </tr>

          <tr>
            <td>Clinical supervision during Kenntnisprüfung</td>
            <td>✓ Pre-departure 3-day orientation training and flight logistics</td>
          </tr>

          <tr>
            <td>Participate in 6-month retention review</td>
            <td>✓ Dedicated Relationship Manager for 12 months post-arrival</td>
          </tr>

        </tbody>

      </table>

    </div>

  </div>

</section>

<section className="hire_process_section py-[32px] md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="hire_process_label">
        HOW IT WORKS
      </p>

      <h2 className="hire_process_title">
        From your first call to your first nurse on the ward — step by step.
      </h2>
    </div>

    <div className="hire_process_wrapper">

      {/* STEP 1 */}

      <div
        className="hire_process_card"
        data-aos="fade-up"
      >

        <div className="hire_process_number">
          1
        </div>

        <div className="hire_process_content">

          <div className="hire_process_header">

            <h3>
              Initial Consultation & Requirements Briefing
            </h3>

            <span>
              Week 1
            </span>

          </div>

          <p>
            A single 60-minute call with your Relationship Manager.
            We capture staffing volumes, specialty requirements,
            and compliance needs. You receive a written summary within 48 hours.
          </p>

        </div>

      </div>

      {/* STEP 2 */}

      <div
        className="hire_process_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <div className="hire_process_number">
          2
        </div>

        <div className="hire_process_content">

          <div className="hire_process_header">

            <h3>
              Candidate Shortlisting & Employer Interviews
            </h3>

            <span>
              Weeks 2–4
            </span>

          </div>

          <p>
            BridgeBeyond presents a curated shortlist with full profiles,
            clinical background, and assessment results.
            You conduct 2–3 online interviews in Germany.
            You decide who you hire.
          </p>

        </div>

      </div>

      {/* STEP 3 */}

      <div
        className="hire_process_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >

        <div className="hire_process_number">
          3
        </div>

        <div className="hire_process_content">

          <div className="hire_process_header">

            <h3>
              Contract Issuance & Training Phase
            </h3>

            <span>
              Months 2–11
            </span>

          </div>

          <p>
            You issue conditional employment contracts.
            Candidates are in the 36-week BridgeBeyond programme —
            A1 to B2, clinical orientation, cultural readiness.
            Quarterly progress dashboards provided.
          </p>

        </div>

      </div>

      {/* STEP 4 */}

      <div
        className="hire_process_card"
        data-aos="fade-up"
        data-aos-delay="300"
      >

        <div className="hire_process_number">
          4
        </div>

        <div className="hire_process_content">

          <div className="hire_process_header">

            <h3>
              Compliance, Certification & Visa
            </h3>

            <span>
              Months 9–14
            </span>

          </div>

          <p>
            BridgeBeyond manages the complete Anerkennung application,
            Berufserlaubnis documentation,
            and Skilled Worker Visa processing.
            Candidate-by-candidate status updates throughout.
          </p>

        </div>

      </div>

      {/* STEP 5 */}

      <div
        className="hire_process_card"
        data-aos="fade-up"
        data-aos-delay="400"
      >

        <div className="hire_process_number">
          5
        </div>

        <div className="hire_process_content">

          <div className="hire_process_header">

            <h3>
              Deployment & 12-Month Post-Arrival Support
            </h3>

            <span>
              Months 14–18+
            </span>

          </div>

          <p>
            Candidates complete pre-departure orientation,
            travel to Germany, and join your facility.
            A dedicated Relationship Manager supports each candidate for 12 months.
          </p>

        </div>

      </div>

    </div>

    {/* Bottom Notice */}

    <div
      className="hire_process_notice"
      data-aos="zoom-in"
    >

      <span className="hire_process_notice_icon">
        ⏱
      </span>

      <p>
        Overall timeline: From partnership agreement to first nurse on the ward —
        approximately 14–18 months. Language training (36 weeks) is the longest phase.
        Partners who invest in it retain nurses.
      </p>

    </div>

  </div>

</section>

<section className="hire_quality_section py-[32px] md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="hire_quality_label">
        CANDIDATE QUALITY STANDARD
      </p>

      <h2 className="hire_quality_title">
        What every BridgeBeyond nurse arrives with.
      </h2>

      <p className="hire_quality_desc">
        German employers have had mixed experiences with Indian nurses.
        The most common problems: language that passes an exam but fails a
        clinical conversation, and cultural adjustment that nobody prepared for.
        BridgeBeyond was built to solve both.
      </p>
    </div>

    {/* TOP 3 CARDS */}

    <div className="hire_quality_cards">

      <div
        className="hire_quality_card"
        data-aos="fade-up"
      >
        <h3>Language Readiness</h3>

        <ul>
          <li>Goethe or TELC B2 certification – after 4 internal mock assessments passed</li>
          <li>VOICE for German™ – clinical communication fluency across 5 dimensions</li>
          <li>Clinical vocabulary: documentation, SBAR communication, medication language</li>
          <li>Not exam-ready – ward-ready. There is a difference. We build the second.</li>
        </ul>
      </div>

      <div
        className="hire_quality_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <h3>Clinical Readiness</h3>

        <ul>
          <li>BSc or MSc Nursing from Anabin-recognised Indian university</li>
          <li>State Nursing Council registration (Registered Nurse status)</li>
          <li>Minimum 1 year clinical experience (Tier A cohorts)</li>
          <li>4-station OSCE assessment at 65%+ before B2 exam</li>
        </ul>
      </div>

      <div
        className="hire_quality_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h3>Cultural Readiness</h3>

        <ul>
          <li>36 weeks of integrated culture and workplace readiness training</li>
          <li>German assertiveness: direct communication, raising concerns, independent decisions</li>
          <li>Discrimination readiness – practiced in scenario-based role plays</li>
          <li>90-Day Integration Plan – built during Phase 4, activated Day 1 in Germany</li>
        </ul>
      </div>

    </div>

    {/* CERTIFICATE TITLE */}

    <h2
      className="hire_certificate_title"
      data-aos="fade-up"
    >
      The Three Certificates Every BridgeBeyond Candidate Carries
    </h2>

    {/* CERTIFICATE CARDS */}

    <div className="hire_certificate_cards">

      <div
        className="hire_certificate_card"
        data-aos="zoom-in"
      >
        <span>External Certificate</span>

        <h3>Goethe or TELC B2</h3>

        <p>
          Employer relevance: visa compliance,
          legal employment right, German authority recognition.
        </p>
      </div>

      <div
        className="hire_certificate_card active"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <span>BridgeBeyond Certificate</span>

        <h3>VOICE for German™</h3>

        <p>
          Employer relevance: clinical communication assurance.
          Can she hold a handover conversation, document in German,
          and speak to patients under pressure?
        </p>
      </div>

      <div
        className="hire_certificate_card active"
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <span>BridgeBeyond Certificate</span>

        <h3>Culture & Workplace Readiness (OSCE)</h3>

        <p>
          Employer relevance: professional behaviour assurance.
          Will she raise concerns, make independent decisions,
          and integrate into a German team?
        </p>
      </div>

    </div>

  </div>

</section>
<section className="hire_support_section py-[120px]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="hire_support_label">
        12-MONTH POST-ARRIVAL SUPPORT
      </p>

      <h2 className="hire_support_title">
        Most placement agencies close the file when a nurse boards a flight.
        We open the most important phase of the partnership.
      </h2>

      <p className="hire_support_desc">
        Candidates who leave German healthcare do so in the first six months —
        not because of poor language, but because of isolation, cultural shock,
        and the absence of anyone whose job is to keep them steady.
        Our Relationship Manager is that person — for every candidate, for 12 months.
      </p>

    </div>

    {/* CARDS */}

    <div className="hire_support_grid">

      <div
        className="hire_support_card"
        data-aos="fade-up"
      >

        <span className="hire_support_phase">
          Phase A
        </span>

        <h3>
          Arrival & Stability
        </h3>

        <p className="hire_support_weeks">
          Weeks 1–4 · Daily contact
        </p>

        <ul>
          <li>Accommodation confirmed before candidate lands</li>
          <li>Health insurance activated in Week 1</li>
          <li>Bank account opened with RM guidance</li>
          <li>Workplace introduction – RM on WhatsApp</li>
          <li>24/7 crisis contact available</li>
        </ul>

      </div>

      <div
        className="hire_support_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <span className="hire_support_phase">
          Phase B
        </span>

        <h3>
          Workplace Integration
        </h3>

        <p className="hire_support_weeks">
          Weeks 5–12 · Weekly calls
        </p>

        <ul>
          <li>Weekly structured RM call with candidate</li>
          <li>Workplace inclusion checks</li>
          <li>Culture adjustment coaching</li>
          <li>Kenntnisprüfung preparation if required</li>
          <li>Discrimination flag protocol: RM action within 24h</li>
        </ul>

      </div>

      <div
        className="hire_support_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >

        <span className="hire_support_phase">
          Phase C
        </span>

        <h3>
          Career Establishment
        </h3>

        <p className="hire_support_weeks">
          Weeks 13–24 · Fortnightly
        </p>

        <ul>
          <li>Berufserlaubnis process managed and tracked</li>
          <li>6-month retention milestone confirmed to employer</li>
          <li>Career progression conversation</li>
          <li>Graduate Network onboarding</li>
          <li>Early warning if integration risk emerges</li>
        </ul>

      </div>

    </div>

    {/* BENEFIT BOX */}

    <div
      className="hire_support_benefit"
      data-aos="zoom-in"
    >

      <h3>
        Employer Benefit
      </h3>

      <p>
        Every 6-month retention milestone is formally confirmed to your HR team
        with a brief status report. If integration risks emerge before they
        become resignations, your RM flags them directly.
        Our goal is the same as yours: a nurse who is still on your ward in Year 2.
      </p>

    </div>

  </div>

</section>
<section className="hire_commercial_section py-[32px] md:py-[80px] bg-[#fff]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="hire_commercial_label">
        COMMERCIAL MODEL
      </p>

      <h2 className="hire_commercial_title">
        Clear. Transparent. No surprises.
      </h2>

      <p className="hire_commercial_desc">
        We operate on a milestone-linked partnership fee model.
        You pay nothing until you have interviewed candidates and decided to hire.
      </p>

    </div>

    {/* TABLE */}

    <div
      className="hire_commercial_table_wrapper"
      data-aos="fade-up"
      data-aos-delay="100"
    >

      <table className="hire_commercial_table">

        <thead>

          <tr>
            <th>Commercial Principle</th>
            <th>What This Means for You</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>No fee before you hire</td>
            <td>
              BridgeBeyond conducts all sourcing, screening, and candidate
              preparation before you pay anything. You pay only after reviewing
              shortlists, conducting interviews, and issuing conditional employment contracts.
            </td>
          </tr>

          <tr>
            <td>Milestone-linked fees</td>
            <td>
              Partnership fees are structured in tranches linked to candidate
              progression milestones. You are never asked to pay a lump sum upfront.
            </td>
          </tr>

          <tr>
            <td>Candidate training costs</td>
            <td>
              Candidates contribute to their own programme fees.
              You are not asked to fund candidate training.
              The employer's commitment is the placement fee — at agreed milestones.
            </td>
          </tr>

          <tr>
            <td>Employer-side commitments</td>
            <td>
              Standard responsibilities: subsidised accommodation,
              employment contract, clinical supervision during Anerkennung.
              Standard for any international nurse.
            </td>
          </tr>

          <tr>
            <td>Pilot batch model</td>
            <td>
              First engagements are structured as pilot batches of 10–20 candidates
              to prove the model before scaling to larger cohorts.
            </td>
          </tr>

          <tr>
            <td>Fee transparency</td>
            <td>
              All commercial terms — amounts, milestone triggers, timelines —
              documented in a written partnership agreement before any sourcing begins.
            </td>
          </tr>

        </tbody>

      </table>

    </div>

    {/* NOTICE */}

    <div
      className="hire_commercial_notice"
      data-aos="zoom-in"
    >

      <div className="hire_commercial_icon">
        ✓
      </div>

      <p>
        No placement fee until you have reviewed, interviewed,
        and decided to hire. Zero financial risk in assessing
        BridgeBeyond as a partner.
      </p>

    </div>

  </div>

</section>

<section className="hire_compliance_section py-[32px] md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="hire_compliance_label">
        COMPLIANCE & ETHICS
      </p>

      <h2 className="hire_compliance_title">
        Every placement is clean, documented, and auditable.
      </h2>

      <p className="hire_compliance_desc">
        German healthcare institutions operate in one of the most regulated employment
        environments in the world. BridgeBeyond is built to be fully compliant on both
        sides of the transaction.
      </p>

    </div>

    <div className="hire_compliance_grid">

      {/* India Side */}

      <div className="hire_compliance_card">

  <h3>
    India-Side Compliance
  </h3>

  <ul className="hire_compliance_list">

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        NSDC Registered – Government of India Skill Development
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        MEA Recognised Recruiter – licensed for international placement
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        WHO Global Code of Practice – no exploitative fees or coercive contracts
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        DigiLocker-verified candidate credentials – no document fraud
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        Candidate consent documented at every stage – no coercion
      </span>
    </li>

  </ul>

</div>

      {/* Germany Side */}

    <div className="hire_compliance_card">

  <h3>
    Germany-Side Compliance
  </h3>

  <ul className="hire_compliance_list">

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        Aligned with German Federal Employment Agency (BA) and GAV tariff
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        EU Mobility Directive compliant – all placements auditable
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        Anerkennung managed per state authority requirements
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        GDPR compliant – candidate data under EU data protection standards
      </span>
    </li>

    <li>
      <Check size={16} strokeWidth={2.5} />
      <span>
        Skilled Worker Visa (Fachkräfteeinwanderungsgesetz 2023/2024)
      </span>
    </li>

  </ul>

</div>

    </div>

  </div>

</section>


 <section className="hire_faq_section py-[32px] md:py-[80px] bg-[#fff]">

      <div className="max-w-[1200px] mx-auto px-2 md:px-0">

        <div className="text-center">
          <p className="hire_faq_label">
            YOUR QUESTIONS, ANSWERED
          </p>

          <h2 className="hire_faq_title">
            What German healthcare employers ask us most.
          </h2>
        </div>

        <div className="hire_faq_wrapper">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="hire_faq_card"
            >

              <button
                className="hire_faq_button"
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? -1 : index
                  )
                }
              >
                <h3>{faq.question}</h3>

                <ChevronDown
                  size={20}
                  className={`hire_faq_icon ${
                    openIndex === index
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="hire_faq_content">
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>

    <section className="hire_contact_section py-[100px] bg-[#F8F9FC]">

  <div className="max-w-[1200px] mx-auto px-2 md:px-0">

    <div className="text-center mb-10">

      <p className="hire_contact_label">
        GET IN TOUCH
      </p>

    </div>

    <div
      className="hire_contact_wrapper"
      data-aos="fade-up"
    >

      {/* Header */}

      <div className="hire_contact_header">

        <h2>
          Ready to solve your staffing shortage? Let's talk.
        </h2>

        <p>
          Fill in this short form. A BridgeBeyond Relationship Manager
          will contact you within 1 business day.
          No pitch decks until you ask for one.
        </p>

      </div>

      {/* Form */}

      <div className="hire_contact_body">

        <form>

          <div className="hire_contact_grid">

            <div className="hire_contact_field">

              <label>
                Your Name *
              </label>

              <input
                type="text"
                placeholder="First and last name"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Job Title *
              </label>

              <input
                type="text"
                placeholder="e.g. Head of HR, Pflegedirektion"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Organisation / Hospital Name *
              </label>

              <input
                type="text"
                placeholder="Hospital or care facility name"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Country *
              </label>

              <input
                type="text"
                placeholder="Germany – (dropdown)"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Email Address *
              </label>

              <input
                type="email"
                placeholder="work@hospital.de"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Phone Number
              </label>

              <input
                type="text"
                placeholder="Optional – +49 ..."
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Number of Nurses Required
              </label>

              <input
                type="text"
                placeholder="Select range – (dropdown)"
              />

            </div>

            <div className="hire_contact_field">

              <label>
                Preferred Specialty
              </label>

              <input
                type="text"
                placeholder="e.g. ICU, elderly care, general ward"
              />

            </div>

          </div>

          <div className="hire_contact_field mt-6">

            <label>
              Message / Additional Context
            </label>

            <textarea
              rows={5}
              placeholder="Optional – max 500 characters"
            />

          </div>

          <div className="hire_contact_btn_wrapper">

            <button
              type="submit"
              className="hire_contact_btn"
            >
              Request a Consultation →
            </button>

          </div>

        </form>

      </div>

    </div>

  </div>

</section>
<section
  className="hire_final_cta_section py-[32px] md:py-[80px]"
  data-aos="fade-up"
>
  <div className="max-w-[1200px] mx-auto px-6 text-center">

    <h2 className="hire_final_cta_title">
      Ready to build a sustainable nursing pipeline?
    </h2>

    <p className="hire_final_cta_desc">
      Let's start with a 30-minute call. We'll tell you exactly what the process
      looks like, what it costs, and what it delivers. No commitment required.
    </p>

    <button className="hire_final_cta_btn">
      Request a Consultation →
    </button>

    <p className="hire_final_cta_email">
      Or email us directly:
      <a href="mailto:contact@bridgebeyond.in">
        contact@bridgebeyond.in
      </a>
    </p>

  </div>
</section>
    </main>
  );
}