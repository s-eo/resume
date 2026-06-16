import React, {ReactElement} from "react";
import {Further, Previous} from "@/app/components/PrevioiusFurther";

type SkillProps = {
    title: string,
    level: number,
};

const Skill = ({title, level}: SkillProps): ReactElement => (
    <div className="w-1/2 min-w-16 text-wrap mt-6">
        <p className="text-gray-600 dark:text-gray-400">{title}</p>
        <div className="h-4 w-full bg-gray-300 p-0 border-0 mt-2.5">
            <div style={{width: level + '%', height: '100%'}}>
                <div className="h-full w-full bg-black dark:bg-white"></div>
            </div>
        </div>
    </div>
);

const technicalSkills: Array<SkillProps> = [
    {
        title: 'JavaScript',
        level:95,
    },
    {
        title: 'TypeScript',
        level: 85,
    },
    {
        title: 'React',
        level: 95,
    },
    {
        title: 'Git',
        level: 85,
    },
    {
        title: 'Jest',
        level: 70,
    },
    {
        title: 'CSS',
        level: 75,
    },
];
const languageSkills: Array<SkillProps> = [
    {
        title: 'Russian (Native)',
        level: 100,
    },
    {
        title: 'English (Intermediate)',
        level: 70
    },
    {
        title: 'Hebrew (א)',
        level: 20
    },
];

const renderSkills = (skills: Array<SkillProps>) => skills.map((props: SkillProps): ReactElement => (
    <Skill {...props} key={props.title}></Skill>
));

export default function Skills() {
    return (
        <div className="main-layout py-16 px-8 sm:px-24 dark:bg-black">
            <Previous url="/experience" />
            <header className="text-4xl font-semibold w-min mb-16">Skills &&nbsp;Proficiencies</header>
            <div className="w-full flex">
                <div className="flex-1">
                    <p className="uppercase font-bold text-gray-700 dark:text-gray-300">Technical skills</p>
                    {renderSkills(technicalSkills)}
                </div>
                <div className="flex-1">
                    <p className="uppercase font-bold text-gray-700 dark:text-gray-300">Languages</p>
                    {renderSkills(languageSkills)}
                </div>
            </div>
            <Further url="/contacts" />
        </div>
    );
}