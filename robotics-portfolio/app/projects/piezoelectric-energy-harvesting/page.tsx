import Header from "@/components/Header";
import PreviewableImage from "@/components/PreviewableImage";
import Footer from "@/components/Footer";
import Link from "next/link";
import { projectPosts } from "@/data/posts";
import Carousel from "@/components/Carousel";

const post = projectPosts.find((item) => item.id === "piezoelectric-energy-harvesting");
const versionOneImages = [
    { src: "/p2/V1-1.jpg", alt: "Piezoelectric prototype version 1, image 1" },
    { src: "/p2/V1-2.jpg", alt: "Piezoelectric prototype version 1, image 2" },
    { src: "/p2/V1-3.jpg", alt: "Piezoelectric prototype version 1, image 3" },
    { src: "/p2/V1-4.jpg", alt: "Piezoelectric prototype version 1, image 4" },
    { src: "/p2/V1-5.jpg", alt: "Piezoelectric prototype version 1, image 5" },
    { src: "/p2/V1-6.jpg", alt: "Piezoelectric prototype version 1, image 6" },
];
const teamMember = [
    { link: "https://www.linkedin.com/in/thanh-nguyen-mech/", name: "Thanh Nguyen", description: "Design, Manufacturing, and Assembly"},
    { link: "https://www.linkedin.com/in/khanh-nguyen-bucknell/", name: "Khanh Nguyen", description: "Material and Experimental Researching"},
    { link: "https://www.linkedin.com/in/nguyen1kkg/", name: "Tom Nguyen", description: "Theoretical Value Researching and Calculating"},
    { link: "hhttps://www.linkedin.com/in/michaeldo/", name: "Michael Do", description: "Data Acquisition and Conducting Experiment"}
];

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
                        Access the full research paper and our video presentation through <Link href="https://drive.google.com/drive/folders/1AwcuC65avF2dxnpT_uIkWpnNjWi7y0-u"> <strong className="text-lg leading-8 text-red-500">this link</strong></Link>
                    </p>
                    <p className="mt-2 text-lg leading-8 text-zinc-300">As the programmer of the research, my main roles are <strong className="text-cyan-300">extracting the voltage from the piezoelectric sensor</strong> and analyzing the data to <strong className="text-cyan-300">form the relationship frequency - voltage</strong></p>
                    <p className="mt-2 text-lg leading-8 text-zinc-300">
                        Our team consists of 4 students:
                        <br />
                        <ul >
                            {teamMember.map((item, index) => (
                                <li key={index} className="font-semibold">
                                    <Link href={item.link} className="text-red-500">{index + 1}. {item.name}: </Link>{item.description}
                                </li>
                            ))}
                        </ul>
                    </p>
                    {/* II */}
                    <h2 className="mt-2 text-2xl font-bold text-white">II. Brainstormings & Calculations</h2>
                    <p className="mt-2 text-lg leading-8 text-zinc-300">Here are some of the images about our process of brainstorming the design and materials. See more about our iterations on Electrical Hardware Integration and Data Acquisition (DAQ) in <Link href="https://github.com/donguyenphu/Piezoelectric_signal_analysis/blob/main/docs/iterations.md" className="text-red-500 font-bold">here</Link></p>
                    <div className="mt-2 text-lg leading-8 flex gap-8">
                        <div className="w-[52%]">
                            <p className="text-white font-bold">1. Version 1</p>
                            <p className="text-zinc-300">For the first version of the prototype, we want to focus on 3 main factors: <strong className="text-cyan-300">Tip mass</strong>, <strong className="text-cyan-300">Material</strong>, and <strong className="text-cyan-300">Frequency</strong>. Besides the tip mass ranging from <strong className="text-cyan-300">50 to 500 grams</strong> and frequency ranging from <strong className="text-cyan-300">60 to 840 Hz</strong>, our selection of materials was <strong className="text-cyan-300">PPA-1001, PET, PP, and Aluminum 6061-T6</strong></p>
                            <p className="text-zinc-300">There are 2 main reasons why we switched to the new version:</p>
                            <ul className="text-lg text-zinc-300">
                                <li className="my-4">
                                    <p className="text-zinc-300"><strong className="text-cyan-300">1. Shortage of time: </strong>With 2 weeks left, it will be not enough time for us to order, manufacture, and iterate until the materials reach the ideal dimensions for experiment, so was the tip mass</p>
                                </li>
                                <li className="my-4">
                                    <p className="text-zinc-300">
                                        <strong className="text-cyan-300">2. Lacking a noise filter: </strong>
                                        Moreover, our DAQ method using direct COM to extract the voltage will take partially the voltage 
                                        because the ADC in the Arduino Nano has finite input impedance. Meanwhile, we also got recommended by our professor of using the oscilloscope, 
                                        which has a built-in filter and also minimize the electrical loading, therby making the measured voltage closely approximates the piezoelectric sensor's open-circuit voltage.
                                    </p>
                                </li>
                            </ul>
                        </div>

                        <div className="w-[48%] rounded-xl overflow-hidden bg-white">
                            <Carousel
                                images={versionOneImages}
                                autoPlayInterval={4000}
                                enablePreview
                                imageFit="contain"
                            />
                        </div>
                    </div>
                    <div className="mt-2 text-lg leading-8">
                        <p className="mt-2 text-lg leading-8 text-white font-bold">2. Version 2</p>
                        <p className="mt-2 text-lg leading-8 text-zinc-300">For the second version of the prototype, we restricted the movement of the force on the piezoelectric sensor to Z-Axis only.
                        Inspired by the flexible linear movement of the bolt rotation, we designed a threaded rod rotated on a shelf with an error of <strong className="text-cyan-300">0.65mm (excluding 3D printer tolerance)</strong> for easily modified but also rigid to hold the piezo sensor</p>
                        <div className="flex gap-2 items-center my-4">
                            <div className="w-[48%]">
                                <PreviewableImage src="/p2/V2-real-life.jpg" alt="" className="w-full h-auto rounded-xl"/>
                            </div>
                            <div className="w-[52%]">
                                <div className="w-full p-2">
                                    <PreviewableImage src="/p2/V2-rod-threaded.png" alt="" className="w-full h-auto rounded-xl"/>
                                </div>
                                <div className="w-full p-2">
                                    <PreviewableImage src="/p2/V2-shelf-threaded.png" alt="" className="w-full h-auto rounded-xl"/>
                                </div>
                            </div>
                        </div>
                        <p className="mt-2 text-lg leading-8 text-zinc-300">Luckily, due to narrowing the scope down to only frequency, our work on measuring and collecting the data went pretty smoothly and less ambiguous. </p>
                    </div>
                    
                    {/* III */}
                    <h2 className="mt-2 text-2xl font-bold text-white">III. Challenges</h2>
                    <p className="text-lg">
                        <p className="mt-2 leading-8 text-white font-bold">1. Uncertainty in using researched formulas</p>
                        <p className="mt-2 leading-8 text-zinc-300">One of the confusion parts when calculating theoretical value is <strong className="text-cyan-300">understanding the nature of the formula - the target that the variable is supposed to aim for</strong>. That led to many of our miscalculations that can be 17-20 times larger than the true value</p>
                        <div className="my-2 p-4">
                            <PreviewableImage src="/p2/Miscalculation-1.jpg" alt="" className="w-full h-auto rounded-xl"/>
                        </div>
                    </p>
                    
                    <p className="text-lg">
                        <p className="mt-2 text-lg leading-8 text-white font-bold">2. Limited budget and funding</p>
                        <p className="mt-2 leading-8 text-zinc-300">We did not get funded in this research. That is part of the reasons why we switched to V2 and chose a low-cost approach and focus on the most important field: Frequency. </p>
                    </p>
                    
                    {/* IV */}
                    <h2 className="mt-2 text-2xl font-bold text-white">IV. Reflection & Learned Lessons</h2>
                    <div className="mt-2 space-y-6 text-sm text-zinc-300">
                        <div className="rounded-2xl bg-white/5 px-6 py-6">
                            <p className="text-lg">
                                <p className="font-bold text-cyan-300">Looking for an estimated/expected result for a specific situation before running the test</p>
                                <p className="mt-2 leading-8 text-zinc-300">During the time for measuring the voltage value from the sensor, our team encountered 2 main traps that mistook it as the authentic voltage value:</p>
                            </p>

                            <div className="flex items-center gap-4 my-2">
                                <div className="w-[100%]">
                                    <p className="text-lg">
                                        <p className="font-bold text-cyan-300 mt-2">1. Mistooking realistic value environmental disturbances</p>
                                        <p className="mt-2 leading-8 text-zinc-300">
                                            We conducted the measurement in a makerspace, where 3D-printers run continuously. <strong className="text-cyan-500">The motor from the printer drives were at a high-frequency tone, connecting the sample points draws a smooth slow-moving sinusoidal graph, accidentally overlapping with the expected graph of the sensor's voltage</strong>. This mistook us that the Oscilloscope automatically did the filtering work and it measured the true value of the sensors.
                                        </p>
                                    </p>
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
