
"use client";
import {
  Euro,
  CalendarDays,
  Umbrella,
  Globe,
  Home,
  ShoppingCart,
  Bus,
  HeartPulse,
  Smartphone,
  PartyPopper,
  Check,
   X,
  Users,
  Coffee,
  Building2,
  Plane,
  ShieldCheck,
} from "lucide-react";

export default function LifeInGermanyPage() {
  return (
    <main>
    
<section
  className="life_germany_hero relative overflow-hidden py-[32px]  md:py-[80px]"
  style={{
    backgroundImage: "url('/images/life_in_g.png')",
  }}
>
  <div className="life_germany_overlay"></div>

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px] relative z-10">

    <div className="life_germany_content">

      <p
        className="life_germany_label"
        data-aos="fade-up"
      >
        FOR NURSES · GERMANY
      </p>

      <h1
        className="life_germany_title"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        Your Life in <span>Germany</span>.
        <br />
        We Help You Build It.
      </h1>

      <p
        className="life_germany_desc"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        BridgeBeyond is the only Indian pathway that gives you a signed job
        contract before you board a flight — and stays with you for your first
        year in Germany. Here is exactly what that looks like.
      </p>

      <div
        className="flex flex-col sm:flex-row gap-4 mt-8"
        data-aos="fade-up"
        data-aos-delay="300"
      >

        <button className="life_germany_primary_btn">
          Apply Now – It's Free →
        </button>

        <button className="life_germany_secondary_btn">
          WhatsApp a Counsellor →
        </button>

      </div>

      <p
        className="life_germany_note"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        No fees to enquire. No fees before your employer says yes.
        No pressure to decide today.
      </p>

    </div>

  </div>
</section>


<section className="why_germany_section py-[32px] md:py-[32px]  md:py-[80px] xl:py-[32px]  md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="why_germany_label">
        WHY GERMANY?
      </p>

      <h2 className="why_germany_title">
        A career move that changes everything.
      </h2>

      <p className="why_germany_desc">
        For Indian nurses, Germany isn't just a destination — it's a
        transformation.
        <br className="hidden md:block" />
        Better pay, humane hours, and a future that actually grows.
      </p>
    </div>

    {/* Cards */}

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12 md:mt-16">

      {/* Card 1 */}

      <div
        className="why_germany_card"
        data-aos="fade-up"
      >
        <Euro
          size={48}
          strokeWidth={1.5}
          className="mx-auto text-[#C89C00]"
        />

        <h3>₹2.8–3.1L</h3>

        <p>
          Monthly take-home in Year 1
          <br />
          (gross €2,600–€2,800)
        </p>
      </div>

      {/* Card 2 */}

      <div
        className="why_germany_card"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <CalendarDays
          size={44}
          strokeWidth={1.5}
          className="mx-auto text-[#C89C00]"
        />

        <h3>5-Day Week</h3>

        <p>
          Structured shifts of 7–8
          <br />
          hours. No unpaid overtime
        </p>
      </div>

      {/* Card 3 */}

      <div
        className="why_germany_card"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <Umbrella
          size={44}
          strokeWidth={1.5}
          className="mx-auto text-[#C89C00]"
        />

        <h3>30 Days</h3>

        <p>
          Paid annual leave per year
          <br />
          vs. 12–15 days in India
        </p>
      </div>

      {/* Card 4 */}

      <div
        className="why_germany_card"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <Globe
          size={44}
          strokeWidth={1.5}
          className="mx-auto text-[#C89C00]"
        />

        <h3>5 Years</h3>

        <p>
          To Permanent Residency
          <br />
          8 years to full citizenship
        </p>
      </div>

    </div>

  </div>

</section>
<section className="earnings_section py-[32px] md:py-[32px]  md:py-[80px] lg:py-[32px]  md:py-[80px]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >

      <p className="earnings_label">
        YOUR EARNINGS
      </p>

      <h2 className="earnings_title">
        What You'll Earn — Year by Year
      </h2>

      <p className="earnings_desc">
        A BSc nurse in India earns ₹25,000–₹40,000 per month.
        Here is what the same nurse earns in Germany — year by year.
      </p>

    </div>

    {/* Table */}

    <div
      className="earnings_table_wrapper"
      data-aos="fade-up"
      data-aos-delay="200"
    >

      <table className="earnings_table">

        <thead>

          <tr>
            <th>Year</th>
            <th>Gross Monthly (€)</th>
            <th>Gross Monthly (₹ approx.)</th>
            <th>Est. Annual Savings (₹)</th>
            <th>Stage</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>Year 1</td>
            <td>€2,600–€2,800</td>
            <td>₹2.8–3.1 lakh/month</td>
            <td>₹9.2–11.8 lakh</td>
            <td>Recognition Period</td>
          </tr>

          <tr>
            <td>Year 2</td>
            <td>€3,400–€3,600</td>
            <td>₹3.7–3.9 lakh/month</td>
            <td>₹17–19.6 lakh</td>
            <td>Licensed Nurse</td>
          </tr>

          <tr>
            <td>Year 3</td>
            <td>€3,500–€3,800</td>
            <td>₹3.8–4.1 lakh/month</td>
            <td>₹18.3–22.3 lakh</td>
            <td>Experienced</td>
          </tr>

          <tr>
            <td>Year 4</td>
            <td>€3,700–€4,200</td>
            <td>₹4.0–4.6 lakh/month</td>
            <td>₹20.9–24.9 lakh</td>
            <td>Growth Stage</td>
          </tr>

          <tr>
            <td>Year 5</td>
            <td>€4,000–€4,500</td>
            <td>₹4.4–4.9 lakh/month</td>
            <td>₹22.3–28.8 lakh</td>
            <td>Senior Role</td>
          </tr>

        </tbody>

      </table>

    </div>

    <p
      className="earnings_note"
      data-aos="fade-up"
    >
      Total estimated earnings over 5 years:
      ₹2.25–₹2.47 crore. These are conservative estimates
      based on Tarif (collective agreement) pay.
    </p>

  </div>

</section>



<section className="cost_section py-[32px] md:py-[32px]  md:py-[80px] lg:py-[32px]  md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="cost_label">
        WHAT LIFE COSTS IN GERMANY
      </p>

      <h2 className="cost_title">
        Germany is more affordable than you think.
      </h2>

      <p className="cost_desc">
        Most people imagine Germany as expensive. The reality for nurses,
        especially with employer housing support is far more manageable.
      </p>
    </div>

    {/* Content */}

    <div className="cost_grid">

      {/* Left Side */}

      <div>

        <div className="cost_card">

          <div className="cost_icon">
            <Home size={20} />
          </div>

          <div>
            <p className="cost_small_title">Accommodation</p>
            <h4>€200–€400/month</h4>
            <span>
              Many employers provide subsidised housing — often free or discounted for the first year.
            </span>
          </div>

        </div>

        <div className="cost_card">

          <div className="cost_icon">
            <ShoppingCart size={20} />
          </div>

          <div>
            <p className="cost_small_title">Groceries & Food</p>
            <h4>€150–€250/month</h4>
            <span>
              German supermarkets (Aldi, Lidl, Rewe) are affordable. Eating out is a treat, not daily.
            </span>
          </div>

        </div>

        <div className="cost_card">

          <div className="cost_icon">
            <Bus size={20} />
          </div>

          <div>
            <p className="cost_small_title">Public Transport</p>
            <h4>€30–€80/month</h4>
            <span>
              Excellent network. No car needed in most cities.
            </span>
          </div>

        </div>

        <div className="cost_card">

          <div className="cost_icon">
            <HeartPulse size={20} />
          </div>

          <div>
            <p className="cost_small_title">Health Insurance</p>
            <h4>Covered by employer</h4>
            <span>
              Statutory health insurance is mandatory and employer-funded from Day 1.
            </span>
          </div>

        </div>

        <div className="cost_card">

          <div className="cost_icon">
            <Smartphone size={20} />
          </div>

          <div>
            <p className="cost_small_title">Phone & Internet</p>
            <h4>€20–€40/month</h4>
            <span>
              Good mobile coverage. SIM cards available on arrival.
            </span>
          </div>

        </div>

        <div className="cost_card">

          <div className="cost_icon">
            <PartyPopper size={20} />
          </div>

          <div>
            <p className="cost_small_title">Personal & Misc.</p>
            <h4>€100–€150/month</h4>
            <span>
              Entertainment, clothing, personal care.
            </span>
          </div>

        </div>

        <div className="cost_total_card">

          <span>Total monthly expenses (approx.)</span>

          <strong>€500–€920/month</strong>

        </div>

      </div>

      {/* Right Side */}

      <div
        className="cost_image_wrapper"
        data-aos="fade-left"
      >
        <img
          src="/images/girls_cycle.png"
          alt="Germany Life"
          className="cost_image"
        />
      </div>

    </div>

  </div>

</section>

    <section className="work_life_section py-[32px] md:py-[32px]  md:py-[80px] lg:py-[100px]">

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

        <div
          className="text-center"
          data-aos="fade-up"
        >
          <p className="work_life_label">
            YOUR WORKING LIFE
          </p>

          <h2 className="work_life_title">
            Germany respects your time. And your expertise.
          </h2>

          <p className="work_life_desc">
            Indian nursing workplaces are often overstretched and undervalued.
            <br />
            Germany operates differently — by law, by culture, and by practice.
          </p>
        </div>

        <div
          className="work_life_table_wrapper"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <table className="work_life_table">

            <thead>
              <tr>
                <th>Aspect</th>

                <th>
                  <div className="country_heading">
                    <span>
                       <img
                            src="/images/in_s.png"
                            alt="Germany Life"
                            className="de_flag"
                          />
                    </span>
                   
                  </div>
                </th>

                <th>
                  <div className="country_heading">
                    <span>
                        <img
                            src="/images/de_s.png"
                            alt="Germany Life"
                            className="de_flag"
                          />
                    </span>
                    
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Working Days</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>6+ days per week</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>5 days per week</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Shift Hours</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>10–12 hours/day</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>7–8 hours/day</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Paid Annual Leave</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>12–15 days per year</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>24–30 days per year</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Overtime</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>Often unpaid or unrecorded</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>Legally paid or compensated</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Health Coverage</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>Personal expense</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>Fully covered by employer</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Job Security</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>Contractual / unstable</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>Strong legal protections</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td>Role Recognition</td>

                <td className="negative">
                  <div className="comparison_cell">
                    <X size={16} />
                    <span>Often undervalued</span>
                  </div>
                </td>

                <td className="positive">
                  <div className="comparison_cell">
                    <Check size={16} />
                    <span>Respected clinical partner</span>
                  </div>
                </td>
              </tr>

            </tbody>

          </table>
        </div>

      </div>

    </section>



<section className="life_beyond_section py-[32px] md:py-[32px]  md:py-[80px] lg:py-[32px]  md:py-[80px] bg-[#F8F9FC]">

  <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px]">

    {/* Heading */}

    <div
      className="text-center"
      data-aos="fade-up"
    >
      <p className="life_beyond_label">
        LIFE IN GERMANY
      </p>

      <h2 className="life_beyond_title">
        Life beyond work — what Germany actually feels like.
      </h2>

      <p className="life_beyond_desc">
        Germany is consistently ranked among the safest, cleanest, most liveable countries
        in Europe. Here is what that means for you and your family.
      </p>
    </div>

    {/* Cards */}

    <div className="life_beyond_grid">

      <div className="life_beyond_card" data-aos="fade-up">
        <div className="life_beyond_icon">
          <Users size={22} />
        </div>

        <h3>Your Family Can Join You</h3>

        <p>
          Germany's immigration law allows family reunification.
          Once your residence permit is established, your spouse and children can join you.
        </p>
      </div>

      <div className="life_beyond_card" data-aos="fade-up" data-aos-delay="100">
        <div className="life_beyond_icon">
          <Coffee size={22} />
        </div>

        <h3>Indian Community & Culture</h3>

        <p>
          Large and growing Indian communities across all major German cities.
          Festivals, food, temples, and familiarity — all within reach.
        </p>
      </div>

      <div className="life_beyond_card" data-aos="fade-up" data-aos-delay="200">
        <div className="life_beyond_icon">
          <Building2 size={22} />
        </div>

        <h3>Safe Cities & Good Neighbourhoods</h3>

        <p>
          Germany's major cities are among the safest in Europe.
          Low crime, clean streets, and well-maintained public spaces.
        </p>
      </div>

      <div className="life_beyond_card" data-aos="fade-up">
        <div className="life_beyond_icon">
          <Plane size={22} />
        </div>

        <h3>Travel Across Europe</h3>

        <p>
          Germany is a Schengen country.
          Your residence permit allows visa-free travel across 26 countries —
          weekends in Paris, Vienna, Prague.
        </p>
      </div>

      <div className="life_beyond_card" data-aos="fade-up" data-aos-delay="100">
        <div className="life_beyond_icon">
          <Home size={22} />
        </div>

        <h3>Path to Permanent Residency</h3>

        <p>
          5 years of employment leads to Permanent Residency.
          After 8 years, you are eligible for German citizenship.
        </p>
      </div>

      <div className="life_beyond_card" data-aos="fade-up" data-aos-delay="200">
        <div className="life_beyond_icon">
          <ShieldCheck size={22} />
        </div>

        <h3>Strong Social Security</h3>

        <p>
          Statutory health insurance, pension contributions, unemployment protection,
          and parental leave — all legally guaranteed from Day 1.
        </p>
      </div>

    </div>

  </div>

</section>

<section className="germany_cta_section py-[60px] md:py-[32px]  md:py-[80px] bg-[#001E54]">

  <div
    className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px] text-center"
    data-aos="zoom-in"
  >

    {/* Flag Icon */}

    <div className="germany_cta_flag">
       <img
          src="/images/de.png"
          alt="Germany Life"
          className="de_flag"
        />
    </div>

    {/* Heading */}

    <h2 className="germany_cta_title">
      Ready to make Germany your next chapter?
    </h2>

    {/* Description */}

    <p className="germany_cta_desc">
      Speak to a BridgeBeyond counsellor and get a clear picture of your
      pathway — no commitment, no fees to enquire.
    </p>

    {/* Buttons */}

    <div className="germany_cta_btns">

      <button className="germany_cta_primary">
        Apply Now — It's Free →
      </button>

      <button className="germany_cta_secondary">
        WhatsApp a Counsellor →
      </button>

    </div>

    {/* Bottom Text */}

    <p className="germany_cta_note">
      No fees to enquire • No pressure to decide today • Your questions,
      answered honestly.
    </p>

  </div>

</section>

    </main>
  );
}