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
                    <p className="mt-2 text-lg leading-8 text-zinc-300">Here are some of the images about our process of brainstorming the design </p>
                    <div className="mt-2 text-lg leading-8">
                        <p className="text-white font-bold">1. Version 1</p>
                        <p className="text-zinc-300">For the first version of the prototype, we want to</p>
                    </div>
                    <div className="mt-2 text-lg leading-8">
                        <p className="mt-2 text-lg leading-8 text-white font-bold">2. Version 2</p>
                        <p className="mt-2 text-lg leading-8 text-zinc-300">For the second version of the prototype, we restricted the movement of the force on the piezoelectric sensor to Z-Axis only.
                        Inspired by the flexible linear movement of the bolt rotation, we designed a threaded rod rotated on a shelf with an error of <strong className="text-cyan-300">0.65mm (excluding 3D printer tolerance)</strong> for easily modified but also rigid to hold the piezo sensor</p>
                        <div className="flex gap-4 items-center my-4">
                            <div className="w-[49%]">
                                <img src="/p2/V2-rod-threaded.png" alt="" className="w-full h-auto rounded-xl"/>
                            </div>
                            <div className="w-[51%]">
                                <img src="/p2/V2-shelf-threaded.png" alt="" className="w-full h-auto rounded-xl"/>
                            </div>
                        </div>
                    </div>
                    
                    {/* III */}
                    <h2 className="mt-2 text-2xl font-bold text-white">III. Challenges</h2>
                    <p className="text-lg">
                        <p className="mt-2 leading-8 text-white font-bold">1. Uncertainty in using researched formulas</p>
                        <p className="mt-2 leading-8 text-zinc-300">One of the confusion parts when calculating theoretical value is understanding the </p>
                    </p>
                    
                    <p className="mt-2 text-lg leading-8 text-white font-bold">2. Limited experience in piezoelectric sensors and material</p>
                    
                    <p className="mt-2 text-lg leading-8 text-white font-bold">3. Limited budget and funding</p>

                    {/* IV */}
                    <h2 className="mt-2 text-2xl font-bold text-white">IV. Reflection & Learned Lessons</h2>
                    <div className="mt-2 space-y-6 text-sm text-zinc-300">
                        <div className="rounded-2xl bg-white/5 px-6 py-6">
                            <p className="text-lg">
                                <p className="font-bold text-cyan-300">Looking for an estimated/expected result for a specific situation before running the test</p>
                                <p className="mt-2 leading-8 text-zinc-300">During the time for measuring the voltage value from the sensor, our team encountered 2 main traps that mistook it as the authentic voltage value:</p>
                            </p>

                            <div className="flex items-center gap-4 my-10">
                                <div className="w-[75%]">
                                    <p className="text-lg">
                                        <p className="font-bold text-cyan-300 mt-2">1. Mistooking realistic value environmental disturbances</p>
                                        <p className="mt-2 leading-8 text-zinc-300">
                                            We conducted the measurement in a makerspace, where 3D-printers run continuously. <strong className="text-cyan-500">The motor from the printer drives were at a high-frequency tone, connecting the sample points draws a smooth slow-moving sinusoidal graph, accidentally overlapping with the expected graph of the sensor's voltage</strong>. This mistook us that the Oscilloscope automatically did the filtering work and it measured the true value of the sensors.
                                        </p>
                                    </p>
                                </div>
                                <div className="w-[25%]">
                                    <img src="/p2/Narrow-Band-Disturbances-Waveform-Illustration.webp" alt="" className="w-full h-auto rounded-xl" />
                                </div>
                            </div>

                            <p className="text-lg my-4">
                                <p className="font-bold text-cyan-300 mt-2">2. Mistooking small value with realistic value</p>
                                <p className="mt-2 leading-8 text-zinc-300">
                                    Before conducting the voltage measurement, we knew that the output voltage value will be small,
                                    but did not truly know how small it is.
                                    After comparing with our calculated theoretical values based on the setup's parameters, <strong className="text-cyan-500">the realistic values are unrealistically about 4 times smaller</strong>.
                                    We figured out that welding the positive terminal indirectly damaged the Top Electrode.
                                </p>
                            </p>
                        </div>
                        <div className="rounded-2xl bg-white/5 px-4 py-4">
                            <p className="text-lg">
                                <p className="font-bold text-cyan-300">Seeking mentorship early, especially when the research is ambiguous</p>
                                <p className="mt-2 leading-8 text-zinc-300">During the time of switching the V1 and V2, when the alternative solutions were all complicated, such as <strong className="text-cyan-500">High-impedance buffer -&gt; Full-wave bridge rectifier</strong> and <strong className="text-cyan-500">Voltage follower (unity-gain buffer)</strong>.
                                    With the limited time (about 2 weeks left), our team reached out to our school professor and was guided on how to  <strong className="text-cyan-500">adjust the oscilloscope</strong> to measure the correct voltage directly from the piezoelectric sensor</p>
                            </p>
                        </div>
                    </div>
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
