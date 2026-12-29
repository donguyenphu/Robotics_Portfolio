import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { projectPosts } from "@/data/posts";
import Carousel from "@/components/Carousel";

const post = projectPosts.find((item) => item.id === "piezoelectric-energy-harvesting");

export default function PiezoelectricEnergyHarvesting() {
  if (!post) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#02040b] text-white">
      <Header />
      <main className="mx-auto max-w-6xl py-14">
        <Link href="/projects" className="mb-6 inline-flex text-sm font-medium text-cyan-300 transition hover:text-cyan-100">
          ← Back to projects
        </Link>
        <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Project</p>
            <h1 className="mt-4 text-5xl font-semibold text-white">{post.title}</h1>
            {/* I */}
            <h2 className="mt-8 text-2xl font-bold text-white">I. Project Overview</h2>
            <p className="mt-2 text-lg leading-8 text-zinc-300">An undergraduate engineering research project investigating the frequency-dependent electromechanical response of a piezoelectric ceramic–brass disc through analytical modeling, experimental characterization, and numerical validation.</p>

            <p className="mt-2 text-lg leading-8 text-zinc-300">The research was submmited to <strong className="text-cyan-300">Central Pennsylvania Engineers Week Challenge (CPEWC)</strong> for approval to display in Engineers Week Banquet in Camp Hill, Pennsylvania. 
                Access the full research paper through <Link href="https://drive.google.com/drive/folders/1AwcuC65avF2dxnpT_uIkWpnNjWi7y0-u"> <strong className="text-lg leading-8 text-red-500">this link</strong></Link>
            </p>

            <p className="mt-2 text-lg leading-8 text-zinc-300">As the programmer of the research, my main roles are <strong className="text-cyan-300">extracting the voltage from the piezoelectric sensor</strong> and analyzing the data to <strong className="text-cyan-300">form the relationship frequency - voltage</strong></p>

            {/* II */}
            <h2 className="mt-2 text-2xl font-bold text-white">II. Brainstormings & Calculations</h2>
            <p className="mt-2 text-lg leading-8 text-white font-bold">1. Version 1</p>
            For the first version of the prototype, we rely on 2 main factors to determine the 
            <p className="mt-2 text-lg leading-8 text-white font-bold">2. Version 2</p>
            <p className="mt-2 text-lg leading-8 text-zinc-300">For the second version of the prototype, we restricted the movement of the force on the piezoelectric sensor to Z-Axis only. 
            Inspired by the flexible linear movement of the bolt rotation, we designed a threaded rod rotated on a shelf with an error of <strong className="text-cyan-300">0.65mm (excluding 3D printer tolerance)</strong> for easily modified but also rigid to hold the piezo sensor</p>
            {/* III */}
            <h2 className="mt-2 text-2xl font-bold text-white">III. Challenges</h2>
            <p className="mt-2 text-lg leading-8 text-white font-bold">1. Uncertainty in using researched formulas</p>
            <p className="mt-2 text-lg leading-8 text-white font-bold">2. Limited experience in piezoelectric sensors and material</p>
            <p className="mt-2 text-lg leading-8 text-white font-bold">3. Limited budget and funding</p>

            {/* IV */}
            <h2 className="mt-2 text-2xl font-bold text-white">IV. Reflection & Learned Lessons</h2>
            <p className="mt-2 text-lg leading-8 text-zinc-300">1. </p>
            <p className="mt-2 text-lg leading-8 text-zinc-300">2.</p>
            <p className="mt-2 text-lg leading-8 text-zinc-300">3. Seeking mentorship early, especially when the research orientation is ambiguous. Our research </p>
            
          
          <Link
            href="https://github.com/donguyenphu/Piezoelectric_signal_analysis"
            className="text-blue-600 hover:text-blue-800 hover:underline"
          >
            <h3 className="mt-2 text-lg leading-8 text-red-500"><strong className="text-2xl">View my work on the research!</strong></h3>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
