import {Further, Previous} from "@/app/components/PrevioiusFurther";

export interface ExperienceCardProps {
    year: number;
    title: string;
    place: string;
    description: string;
}

import ExperienceCard from '@/app/experience/components/ExperienceCard';

const jobsList: Array<ExperienceCardProps> = [
    {
        year: 2025,
        title: "Developer",
        place: 'Kitchen',
        description: "Creating resume",
    },

    {
        year: 2024,
        title: "Developer",
        place: 'Library',
        description: "Coding on web components",
    },

    {
        year: 2023,
        title: "Developer",
        place: 'Cafe',
        description: "The quick, brown fox jumps over a lazy dog. DJs flock by when MTV ax quiz prog. Junk MTV quiz graced by fox whelps. Bawds jog, flick quartz, vex nymphs. Waltz, bad nymph, for quick jigs vex! Fox nymphs grab quick-jived waltz. Brick quiz whangs jumpy veldt fox. Bright vixens jump; dozy fowl quack. Quick wafting zephyrs vex bold Jim. Quick zephyrs blow, vexing daft Jim. Sex-charged fop blew my junk TV quiz. How quickly daft jumping zebras vex. Two driven jocks help fax my big quiz. Quick, Baz, get my woven flax jodhpurs! \"Now fax quiz Jack!\" my brave ghost pled. Five quacking zephyrs jolt my wax bed. Flummoxed by job, kvetching W. zaps Iraq. Cozy sphinx waves quart jug of bad milk. A very bad quack might jinx zippy fowls. Few quips galvanized the mock jury box. Quick brown dogs jump over the lazy fox. The jay, pig, fox, zebra, and my wolves quack! Blowzy red vixens fight for a quick jump. Joaquin Phoenix was gazed by MTV for luck. A wizard’s job is to vex chumps quickly in fog. Watch \"Jeopardy!\", Alex Trebek's fun TV quiz game. Woven silk pyjamas exchanged for blue quartz. Brawny gods just",
    }
];

export default function ExperiencePage() {
    return (
        <div className="w-full main-layout p-14 sm:flex sm:justify-around dark:bg-black">
            <Previous url="/about" />
            <header className="text-4xl font-semibold w-min mb-16">Experience &&nbsp;Education</header>
            <div className="w-6/12">{jobsList.map(job =>
                <ExperienceCard {...job} key={job.title + job.place} />
            )}</div>
            <Further url="/skills" />
        </div>
    );
}