
import { FaPlayCircle, FaFilePdf } from "react-icons/fa";

const DemoSection = () => {
  return (
    <section id="demoSection" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="font-semibold uppercase tracking-widest text-orange-500">
            Product Demo
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            See ArkaAI in Action
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
            Watch how ArkaAI forecasts solar generation,
            recommends the best appliance usage time,
            and helps homeowners maximize energy savings.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
          <video controls className="w-full">
            <source src="/demo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/ArkaAI_Brochure.pdf"
            download="ArkaAI_Brochure.pdf"
            className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            <FaFilePdf size={20} />
            Download Project Brochure
          </a>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
