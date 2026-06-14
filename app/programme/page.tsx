"use client";
import './programme.css';
import {
  Clock3,
  BookOpen,
  Award,
  Globe,
} from "lucide-react";

export default function ProgrammePage() {
  return (
    <main>

      {/* HERO */}

   <section className="programme_hero_section">

  <div className="programme_container">

    <div className="programme_hero_grid">

      {/* LEFT CONTENT */}

      <div
        data-aos="fade-right"
        data-aos-duration="1200"
      >

        <p className="programme_section_label">
          THE BRIDGEBEYOND PROGRAMME
        </p>

        <h1 className="programme_hero_title">
          The Programme That
          <br />
          Gets You There.
        </h1>

        <p className="programme_hero_desc">
          36 weeks. 4 phases. 3 certifications.
          One goal: a signed job in Germany —
          before you board any flight.
          We complete the entire programme in India.
          No shortcuts.
        </p>

        <div
          className="programme_btn_wrapper"
          data-aos="fade-up"
          data-aos-delay="300"
        >

          <button className="programme_primary_btn">
            Apply Now – It's Free
          </button>

          <button className="programme_secondary_btn">
            WhatsApp a Counsellor
          </button>

        </div>

        <p
          className="programme_small_text"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          No fees before employer approval.
        </p>

      </div>

      {/* RIGHT IMAGE */}

      <div
        data-aos="fade-left"
        data-aos-duration="1200"
        data-aos-delay="200"
      >

        <div className="programme_hero_placeholder">
          Hero Image
        </div>

      </div>

    </div>

  </div>

</section>

      {/* WHY BRIDGEBEYOND */}

      <section className="programme_why_section">

            <div className="programme_container">

                <div
                className="programme_heading"
                data-aos="fade-up"
                data-aos-duration="1000"
                >
                <p className="programme_section_label">
                    HIGHLIGHTS OF THE PROGRAM
                </p>

                <h2 className="programme_section_title">
                    Why BridgeBeyond?
                </h2>
                </div>

                <div className="programme_stats_grid">

                <div
                    className="programme_stats_card"
                    data-aos="zoom-in-up"
                    data-aos-delay="100"
                    data-aos-duration="800"
                >
                    <h3>36 Weeks</h3>
                    <p>Complete <br /> programme in India</p>
                </div>

                <div
                    className="programme_stats_card"
                    data-aos="zoom-in-up"
                    data-aos-delay="200"
                    data-aos-duration="800"
                >
                    <h3>A1 to B2</h3>
                    <p>Full German <br /> language journey</p>
                </div>

                <div
                    className="programme_stats_card"
                    data-aos="zoom-in-up"
                    data-aos-delay="300"
                    data-aos-duration="800"
                >
                    <h3>3 Certs</h3>
                    <p>Certifications <br /> on completion</p>
                </div>

                <div
                    className="programme_stats_card"
                    data-aos="zoom-in-up"
                    data-aos-delay="400"
                    data-aos-duration="800"
                >
                    <h3>648 Hours</h3>
                    <p>Structured <br /> training hours</p>
                </div>

                </div>

            </div>

        </section>

      {/* RIGHT FIT */}

    

      <section className="programme_fit_section py-24 bg-[#F8F9FC]">
        <div className="programme_container max-w-[1200px] mx-auto px-6">

            <div
            className="programme_heading text-center"
            data-aos="fade-up"
            >
            <p className="programme_section_label uppercase tracking-[2px] text-[#D4A017] text-xs font-semibold">
                ELIGIBILITY
            </p>

            <h2 className="programme_section_title mt-4 text-[#0F3D8C] text-[48px] font-bold leading-[1.2]">
                Are you the right fit? Here are the honest answers.
            </h2>

            <p className="programme_section_desc max-w-[720px] mx-auto mt-6 text-[#6B7280] text-lg">
                We would rather tell you the truth now than have you find out later.
                Eligibility is not a barrier — it is a filter that protects your time and ours.
            </p>
            </div>

            <div className="programme_fit_grid grid lg:grid-cols-2 gap-6 mt-16">

            <div
                className="programme_fit_card programme_yes_card"
                data-aos="fade-right"
            >
                <h3>You Must Have</h3>

                <ul>
                <li>BSc Nursing or MSc Nursing from an Arabin-recognised institution</li>
                <li>State Nursing Council registration (Registered Nurse)</li>
                <li>Age between 20 and 36 years</li>
                <li>Minimum 1 year of clinical experience</li>
                <li>Basic English communication ability</li>
                <li>Willingness to commit to 36 weeks of training</li>
                <li>Intent to live and work in Germany for at least 5 years</li>
                </ul>
            </div>

            <div
                className="programme_fit_card programme_no_card"
                data-aos="fade-left"
            >
                <h3>You Must Not Have</h3>

                <ul>
                <li>GNM or ANM qualification only</li>
                <li>Age above 36 years at enrolment</li>
                <li>No State Nursing Council registration</li>
                <li>Criminal record affecting visa issuance</li>
                <li>Outstanding loan or visa rejection issues</li>
                </ul>
            </div>

            </div>

            <div
            className="programme_notice mt-4"
            data-aos="zoom-in" >
            <p className="max-w-[860px] mx-auto text-start text-[#6B7280] text-lg">
                Not sure if you qualify? WhatsApp a BridgeBeyond counsellor.
                We review your profile honestly within 24 hours —
                no sales call, no pressure.
            </p>

            <button className="programme_notice_btn">
                WhatsApp →
            </button>
            </div>

        </div>
     </section>

    {/* PROGRAMME STRUCTURE */}

<section className="programme_structure_section">

  <div className="programme_container">

    <div className="programme_heading">

      <p className="programme_section_label">
       YOUR 36-WEEK PROGRAMME
      </p>

      <h2 className="programme_section_title">
        Not a course.
        A complete transformation.
      </h2>

      <p className="programme_section_desc max-w-[720px] mx-auto text-center">
        36 weeks. 4 phases. 3 certifications. One goal: a job in Germany, with a signed contract, before departure. We complete the entire programme in India — so you arrive prepared, not hoping.
      </p>

    </div>

    <div className="programme_numbers_grid">

      <div>
        <h3>36 Weeks</h3>
        <p>Complete programme — entirely <br /> in India before departure</p>
      </div>

      <div>
        <h3>A1 + B2</h3>
        <p>Full German language journey — <br /> Goethe or TELC certification</p>
      </div>

      <div>
        <h3>648 Hours</h3>
        <p>Total structured training contact <br /> hours across all phases</p>
      </div>

      <div>
        <h3>3 Certs</h3>
        <p>1 external (B2) + 2 BridgeBeyond- <br /> issued</p>
      </div>

    </div>

    {/* PHASES */}

    <div className="programme_phase_grid">

      <div className="programme_phase_card">       

        <h3><span>1</span> Phase 1: Courage</h3>
        <div className="tyni_text ml-11">Weeks 1–8 · 144 hours</div>

        <p>
          From silence to belief. You begin with conversational German — not grammar rules. By the end of Phase 1, you are speaking, listening, and building confidence in a language that felt impossible on Day 1.
        </p>

      </div>

      <div className="programme_phase_card">       

        <h3><span>2</span> Phase 2: Competence</h3>
        <div className="tyni_text ml-11">Weeks 9–22 · 252 hours</div>
        <p>
          A1 through B1. Clinical German vocabulary, SBAR communication, nursing documentation. You leave Phase 2 with functional language and the clinical vocabulary to do your job in German.
        </p>

      </div>

      <div className="programme_phase_card">        

        <h3> <span>3</span> Phase 3: Confidence</h3>
        <div className="tyni_text ml-11">Weeks 23–32 · 180 hours</div>
        <p>
          B2 mastery. German assertiveness training. OSCE workshops. Mock assessments. By the end of Phase 3, you are not just language-ready — you are ward-ready. You sit your B2 exam here.
        </p>

      </div>

      <div className="programme_phase_card programme_phase_highlight">        

        <h3><span style={{ backgroundColor: "#F0C519" }}>4</span> Phase 4: Germany Ready</h3>
        <div className="tyni_text ml-11">Weeks 33–36 · 72 hours</div>
        <p>
         Not language — life. Your 90-Day Integration Plan. German workplace culture. Discrimination readiness. Housing, banking, and community. You board your flight knowing exactly what the first 90 days will look like.
        </p>

      </div>

    </div>

  </div>

</section>

{/* GERMANY JOURNEY */}

<section className="programme_journey_section">

  <div className="programme_container">

    <div className="programme_heading">
        <p className="programme_journey_section_label mb-10">
            THE RECOGNITION PATHWAY
      </p>
      <h2 className="programme_journey_title">
        From Indian Nurse to German Registered Nurse
        — step by step.
      </h2>
    <p className="max-w-[720px] mx-auto mt-6 text-center text-[#fff] text-lg">
        Germany has a clear, government-regulated pathway for foreign nurses. BridgeBeyond manages every step of this process — you focus on your training, we handle the paperwork, the applications, and the follow-up.
    </p>
    </div>

    <div className="programme_journey_wrapper">

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          1
        </div>

        <div className="w-full">
       <div className="flex justify-between items-center gap-4 w-full">
            <h3 className="text-[30px] font-normal text-[#fff]">
                Arrival in Germany
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
                BridgeBeyond + Employer
            </div>
        </div>
          <p>
            You join your employer as an Assistant Nurse (Pflegehilfskraft) while full recognition is processed.
          </p>

        </div>

      </div>

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          2
        </div>

        <div className="w-full">
         <div className="flex justify-between items-center gap-4">
            <h3 className="text-[30px] font-normal text-[#fff]">
               Credential Verification (Anerkennungsverfahren)
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
                BridgeBeyond — fully managed
            </div>
        </div>

          <p>
            German authorities review your Indian credentials against German nursing standards. BridgeBeyond prepares and submits all documentation.
          </p>

        </div>

      </div>

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          3
        </div>

        <div className="w-full">

           <div className="flex justify-between items-center gap-4">
            <h3 className="text-[30px] font-normal text-[#fff]">
               Kenntnisprüfung (Knowledge Exam)
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
                BridgeBeyond + Employer
            </div>
        </div>

          <p>
           If shortfalls are identified between your Indian training and German standards, you sit a knowledge exam. BridgeBeyond prepares you in advance.
          </p>

        </div>

      </div>

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          4
        </div>

        <div className="w-full">
        <div className="flex justify-between items-center gap-4">
            <h3 className="text-[30px] font-normal text-[#fff]">
               Anpassungslehrgang (Adaptation Course)
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
                Employer + Vocational School
            </div>
        </div>


          <p>
            An alternative to the exam — a supervised clinical placement to demonstrate competency. Your employer provides clinical supervision.
          </p>

        </div>

      </div>

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          5
        </div>

        <div className="w-full">

           <div className="flex justify-between items-center gap-4">
            <h3 className="text-[30px] font-normal text-[#fff]">
               Full Recognition Granted (Berufserlaubnis)
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
               German Authority
            </div>
        </div>


          <p>
            You are now officially a Registered Nurse (Pflegefachkraft) in Germany. Your full rights, responsibilities, and salary band apply.
          </p>

        </div>

      </div>

      <div className="programme_journey_card">

        <div className="programme_journey_number">
          6
        </div>

        <div className="w-full">

           <div className="flex justify-between items-center gap-4">
            <h3 className="text-[30px] font-normal text-[#fff]">
              Salary Upgrade
            </h3>

            <div className="text-sm font-medium text-[#F0C519]">
              Employer
            </div>
          </div>

          <p>
            Your pay increases to the full Registered Nurse band — typically from recognition in Month 4–8. BridgeBeyond confirms this milestone to you and your employer.
          </p>

        </div>

      </div>

    </div>

  </div>

</section>
{/* POST ARRIVAL SUPPORT */}

<section className="programme_support_section">

  <div className="programme_container">

    <div className="programme_heading">
        <p className="programme_journey_section_label mb-10">POST-ARRIVAL SUPPORT</p>

      <h2 className="programme_section_title">
        The programme doesn't end when you land.
        It enters its most important phase.
      </h2>

      <p className="programme_section_desc max-w-[720px] mx-auto mt-6 text-center text-[#1E1E1EA6] text-lg">
        Most candidates who leave German healthcare do so in the first 90 days — not because of poor language, but because of isolation, cultural shock, and the absence of anyone whose job is to keep them steady. Your Relationship Manager is that person.
      </p>

    </div>

    <div className="programme_support_grid">

      <div className="programme_support_card">

        <span className="programme_support_badge">
          Month 1
        </span>

        <h3>Arrival & Settling</h3>

        <ul>
          <li>Accommodation confirmed before you land</li>
          <li>Health insurance activated in Week 1</li>
          <li>Bank account opened with RM guidance</li>
          <li>Workplace introduction — RM on WhatsApp</li>
          <li>24/7 crisis contact available</li>
        </ul>

      </div>

      <div className="programme_support_card">

        <span className="programme_support_badge">
          Month 3
        </span>

        <h3>Workplace Integration</h3>

        <ul>
          <li>Weekly structured call with your Relationship Manager</li>
          <li>Workplace inclusion checks — shift briefings, team communication</li>
          <li>Culture adjustment coaching — specific to your ward and city</li>
          <li>Kenntnisprüfung preparation if required</li>
          <li>Discrimination flag protocol: RM action within 24 hours</li>
        </ul>

      </div>

      <div className="programme_support_card">

        <span className="programme_support_badge">
          Month 12
        </span>

        <h3>Career Advancement</h3>

        <ul>
          <li>Berufserlaubnis process managed and tracked</li>
          <li>6-month retention milestone confirmed to your employer</li>
          <li>Career progression conversation — your next steps</li>
          <li>Graduate Network (Brücke) onboarding</li>
          <li>Early warning raised if integration risk emerges</li>
        </ul>

      </div>

    </div>

    <div className="programme_support_notice">
      Your dedicated relationship manager stays with you throughout your first year.
    </div>

  </div>

</section>



{/* PROGRAMME FEES */}

<section className="programme_fee_section py-[80px] bg-[#F8F9FC]">
  <div className="max-w-[1200px] mx-auto px-6">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="programme_section_label">
        WHAT YOU PAY · WHEN YOU PAY IT
      </p>

      <h2 className="programme_section_title max-w-[1000px] mx-auto mt-4">
        No hidden costs. No surprises. No fees before your employer says yes.
      </h2>

      <p className="programme_section_desc max-w-[760px] mx-auto mt-8">
        Other programmes charge you before they arrange a single interview.
        We don't. You pay the programme fee after you are accepted into
        BridgeBeyond. You pay nothing before your employer signs your contract.
      </p>
    </div>

    {/* Price Cards */}

    <div className="grid lg:grid-cols-2 gap-8 mt-20">

      {/* Option A */}

      <div
        className="programme_fee_card_dark"
        data-aos="fade-right"
      >
        <span className="programme_badge_dark">
          10% Subvention Applied
        </span>

        <h5 className="programme_option_title">
          Option A – Upfront Payment
        </h5>

        <h3 className="programme_price_white">
          ₹1,35,000
        </h3>

        <p className="programme_gst_text">
          incl. GST
        </p>

        <p className="programme_card_desc_white">
          Pay the full programme fee upfront via Razorpay and receive a 10%
          subvention – making the effective fee ₹1,35,000 instead of ₹1,50,000.
          One payment. No instalments.
        </p>
      </div>

      {/* Option B */}

      <div
        className="programme_fee_card_light"
        data-aos="fade-left"
      >
        <span className="programme_badge_light">
          Zero Extra Cost
        </span>

        <h5 className="programme_option_title_blue">
          Option B – EMI via JusPay
        </h5>

        <h3 className="programme_price_blue">
          ₹1,50,000
        </h3>

        <p className="programme_gst_text">
          incl. GST · monthly instalments
        </p>

        <p className="programme_card_desc">
          Pay in monthly instalments through our finance partner JusPay.
          No additional interest. No hidden processing fees.
          Total cost: ₹1,50,000 spread across the programme duration.
        </p>
      </div>

    </div>

    {/* Scholarship */}

    <div
      className="text-center mt-24"
      data-aos="fade-up"
    >
      <h2 className="programme_scholarship_title">
        The BridgeBeyond Relocation Scholarship
      </h2>

      <p className="programme_section_desc max-w-[720px] mx-auto mt-6">
        Once you land in Germany and begin working,
        BridgeBeyond pays you back — in three milestone-linked tranches —
        directly to your Indian bank account.
        Total: ₹1,35,000.
      </p>
    </div>

    {/* Scholarship Cards */}

    <div className="grid md:grid-cols-3 gap-6 mt-14">

      <div
        className="programme_scholarship_card"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <h3>₹50,000</h3>

        <p>
          You land in Germany and report to your employer
        </p>
      </div>

      <div
        className="programme_scholarship_card"
        data-aos="zoom-in"
        data-aos-delay="200"
      >
        <h3>₹42,500</h3>

        <p>
          You complete 3 months of continuous employment
        </p>
      </div>

      <div
        className="programme_scholarship_card"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <h3>₹42,500</h3>

        <p>
          You complete 6 months of continuous employment
        </p>
      </div>

    </div>

  </div>
</section>


{/* FAQ */}

<section className="programme_faq_section py-[80px] bg-[#fff]">

  <div className="max-w-[1200px] mx-auto px-6">

    <div className="text-center mb-16">

      <p className="programme_section_label">
        YOUR QUESTIONS, ANSWERED
      </p>

      <h2 className="programme_section_title mt-4">
        The questions every nurse asks — answered honestly.
      </h2>

    </div>

    <div className="space-y-8">

      {/* FAQ 1 OPEN */}

      <details
        open
        className="programme_faq_card"
      >
        <summary className="programme_faq_question">
          Q: Do I need to know German before I apply?
        </summary>

        <p className="programme_faq_answer">
          No. You start from zero. We take you from A1 to B2 in 36 weeks.
          The only language requirement at enrolment is basic English
          communication ability, which is standard for all BSc-level nurses in India.
        </p>
      </details>

      {/* FAQ 2 */}

      <details className="programme_faq_card">
        <summary className="programme_faq_question">
          Q: What is the total timeline from applying to landing in Germany?
        </summary>

        <p className="programme_faq_answer">
          Approximately 14–18 months from enrolment to deployment.
          The 36-week programme is the longest phase.
          Anerkennung and visa processing run in parallel during the final months,
          so timelines overlap.
        </p>
      </details>

      {/* FAQ 3 */}

      <details className="programme_faq_card">
        <summary className="programme_faq_question">
          Q: Will I have a job before I leave India?
        </summary>

        <p className="programme_faq_answer">
          Yes. That is the BridgeBeyond commitment.
          You will have a signed employer contract before you board any flight.
          We do not deploy candidates without a contract in hand.
        </p>
      </details>

      {/* FAQ 4 */}

      <details className="programme_faq_card">
        <summary className="programme_faq_question">
          Q: Can my family come with me to Germany?
        </summary>

        <p className="programme_faq_answer">
          Yes, but not immediately.
          Once you have your residence permit established — typically 3–6 months
          after arrival — you can begin the family reunification process.
          Your Relationship Manager guides you through this.
        </p>
      </details>

      {/* FAQ 5 */}

      <details className="programme_faq_card">
        <summary className="programme_faq_question">
          Q: How is BridgeBeyond different from other agencies?
        </summary>

        <p className="programme_faq_answer">
          Three things. First: job contract signed before departure — not after.
          Second: we manage the entire journey, including the first 12 months
          in Germany. Third: we are backed by EduBridge – 16 years of workforce
          delivery infrastructure, not a new start-up.
        </p>
      </details>

      {/* FAQ 6 */}

      <details className="programme_faq_card">
        <summary className="programme_faq_question">
          Q: What happens if I don't pass the B2 exam?
        </summary>

        <p className="programme_faq_answer">
          You do not sit the B2 exam until you have passed four internal mock
          assessments at BridgeBeyond standard. If you sit and do not pass,
          you receive one additional preparation cycle at no extra cost before
          your next attempt.
        </p>
      </details>

    </div>

  </div>

</section>
{/* CTA */}

{/* CTA SECTION */}

<section className="programme_cta_section py-[80px] bg-[#001E54]">

  <div className="max-w-[1200px] mx-auto px-6">

    <div
      className="text-center"
      data-aos="zoom-in"
    >

      <h2 className="programme_cta_title">
        Ready to make Germany your next chapter?
      </h2>

      <p className="programme_cta_desc">
        Speak to a BridgeBeyond counsellor and get a clear picture of your
        pathway — no commitment, no fees to enquire.
      </p>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-12">

        <button className="programme_cta_primary_btn">
          Apply Now — It's Free →
        </button>

        <button className="programme_cta_secondary_btn">
          WhatsApp a Counsellor →
        </button>

      </div>

      <p className="programme_cta_note">
        No fees to enquire · No fees before your employer says yes · No pressure to decide today.
      </p>

    </div>

  </div>

</section>
    </main>
  );
}