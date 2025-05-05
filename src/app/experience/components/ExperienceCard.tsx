import {ExperienceCardProps} from '../page'

export default function ExperienceCard({ year, title, place, description }: ExperienceCardProps) {
    return (
        <div className="ExperienceCard flex mb-16">
            <div className="year w-12 mr-16 font-bold">{year}</div>
            <div className="job">
                <div className="title font-bold capitalize">{title}</div>
                <div className="place">{place}</div>
                <div className="description mt-4">{description}</div>
            </div>
        </div>
    );
}