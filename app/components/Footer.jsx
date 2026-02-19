import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#EDE9E3] text-[#1F3B1F]">

      {/* MAIN FOOTER */}
      <div className="px-6 md:px-24 py-20">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">

          {/* LEFT */}
          <div>
            <h3 className="text-4xl font-medium mb-8">
              Dr. Maya Reynolds
            </h3>

            <p className="text-lg leading-relaxed">
              123 Example Road <br />
              Minneapolis, MN
            </p>

            <div className="mt-8 space-y-3 text-lg">
              <a
                href="mailto:email@example.com"
                className="underline hover:opacity-70"
              >
                email@example.com
              </a>
              <br />
              <a
                href="tel:5555555555"
                className="underline hover:opacity-70"
              >
                (555) 555-5555
              </a>
            </div>
          </div>

          {/* MIDDLE */}
          <div>
            <h4 className="text-3xl font-medium mb-8">
              Hours
            </h4>

            <p className="text-lg leading-relaxed">
              Monday – Friday <br />
              10am – 6pm
            </p>
          </div>

          {/* RIGHT */}
        {/* RIGHT */}
<div className="md:justify-self-end text-left md:text-right">

  <h4 className="text-3xl font-medium mb-8">
    Find
  </h4>

  <div className="space-y-4 text-lg">
    <Link href="/" className="underline hover:opacity-70 block">
      Home
    </Link>
    <Link href="/contact" className="underline hover:opacity-70 block">
      Contact
    </Link>
    <Link href="/blog" className="underline hover:opacity-70 block">
      Blog
    </Link>
  </div>

</div>


        </div>

      </div>

      {/* BOTTOM LEGAL AREA */}
      <div className="bg-[#E3DED8] py-12 px-6 text-center text-base">

        <div className="space-x-6 mb-6">
          <a href="#" className="underline hover:opacity-70">
            Privacy & Cookies Policy
          </a>
          <a href="#" className="underline hover:opacity-70">
            Good Faith Estimate
          </a>
          <a href="#" className="underline hover:opacity-70">
            Website Terms & Conditions
          </a>
          <a href="#" className="underline hover:opacity-70">
            Disclaimer
          </a>
        </div>

        <p className="mb-4">
          Website Template Credits:{" "}
          <span className="underline">Grow My Therapy</span>
        </p>

        <p>
          All Rights Reserved © 2026 Your Business Name Here, LLC.
        </p>

      </div>

    </footer>
  );
}
