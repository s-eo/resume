'use client';
import {useCallback} from "react";
import {Further, Previous} from "@/app/components/PrevioiusFurther";
import FalbackedImage from "@/app/contacts/components/FalbackedImage";

enum SocialMedia {
    'linkedin' = 'linkedin',
    'facebook' = 'facebook',
    'instagram' = 'instagram',
    'github' = 'github',
}

const socialLinks = {
    [SocialMedia.linkedin]: 'https://www.linkedin.com/in/elena-konstantinova-458591273/',
    [SocialMedia.github]: 'https://github.com/s-eo',
    [SocialMedia.facebook]: 'https://www.facebook.com/konstantinovaskakovskayaelena',
    [SocialMedia.instagram]: 'https://www.instagram.com/skakovskayaelena/',
};


const visualizeCopy = () => {
    const copy = document.getElementById('copy') as HTMLImageElement;
    const copied = document.getElementById('copied') as HTMLImageElement;

    copy.dataset.active = '';
    copied.dataset.active = 'true';

    setTimeout(() => {
        copy.dataset.active = 'true';
        copied.dataset.active = '';
    }, 1000);
}

const copyCLick = () => {
    const selection: Selection|null = window.getSelection();
    const emailElement: HTMLElement|null = document.getElementById("email");

    if (selection && selection.rangeCount > 0) {
        selection.removeAllRanges();
    }

    if (emailElement && selection) {
        const range = document.createRange();
        range.selectNode(emailElement);
        selection.addRange(range);
        navigator.clipboard.writeText(emailElement.textContent || '')
            .then(() => {
                selection.removeAllRanges();
                visualizeCopy();
            });
    }
}

export default function Contacts() {
    const handleCopyClick = useCallback(copyCLick, []);

    return (
        <div className="main-layout bg-black sm:flex sm:py-24">
            <Previous url="/skills" />
            <div className="p-8 sm:p-0 sm:w-1/3">
                <img
                    className="max-h-screen"
                    src="/photo_contacts.jpg"
                ></img>
            </div>
            <div className="text-white flex flex-col gap-y-12 sm:gap-y-2 justify-around ml-20">
                <p className="text-2xl font-semibold">Reach out</p>
                <div>
                    <p className="text-xl font-semibold">Elena Konstantinova</p>
                    <p className="mt-4 select-text">
                        <span id="email" className="mr-3">eoskakovskaya@gmail.com</span>
                        <span>
                            <img id="copy" src="/copy.png"
                                 data-active
                                 className="h-5 inline-block invert cursor-pointer
                                  transition hidden data-[active='true']:inline-block"
                                 onClick={handleCopyClick}/>
                            <img id="copied" src="/ok.png"
                                 className="h-5 cursor-pointer transition hidden data-[active='true']:inline-block"/>
                        </span>
                    </p>
                </div>
                <div>
                    <p className="uppercase text-xs font-semibold">Connect with me</p>
                    <div className="flex invert mt-4 gap-x-3">
                        {
                            Object.entries(socialLinks).map(([resource, link]) =>
                                <FalbackedImage name={resource} url={link} key={resource} />
                            )
                        }
                    </div>
                </div>
            </div>
            <Further url="/" />
        </div>
    );
}