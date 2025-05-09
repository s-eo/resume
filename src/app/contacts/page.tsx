'use client';
import Image from 'next/image'
import Link from "next/link"
import {SyntheticEvent, useCallback} from "react";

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

export default function Contacts() {
    const defaultLinkSrc = '/link.png';

    const handleError = useCallback((event: SyntheticEvent<HTMLImageElement>) => {
        try {
            // try ones to set default icon
            // in case when no icon for social media resource was found
            const target = event.currentTarget as HTMLImageElement;
            if (!target.dataset.src) {
                event.currentTarget.src = defaultLinkSrc;
                target.dataset.src = 'new';
            }
        } catch (e) { console.error(e); }
    }, []);

    return (
        <div className="main-layout bg-black sm:flex sm:py-24">
            <img className="p-8 sm:p-0 sm:w-1/3" src="/photo_contacts.jpg"></img>
            <div className="text-white flex flex-col gap-y-12 sm:gap-y-2 justify-around ml-20">
                <p className="text-2xl font-semibold">Reach out</p>
                <div>
                    <p className="text-xl font-semibold">Elena Konstantinova</p>
                    <p className="mt-4 select-text">eoskakovskaya@gmail.com</p>
                </div>
                <div>
                    <p className="uppercase text-xs font-semibold">Connect with me</p>
                    <div className="flex invert mt-4 gap-x-3">
                        {
                            Object.entries(socialLinks).map(([resource, link]) => (
                                <Link key={resource} href={link}>
                                    <Image src={"/" + resource + ".png"}
                                         alt={"Link to social media " + resource}
                                         width="32"
                                         height="32"
                                         onError={handleError}
                                         unoptimized={true}
                                    />
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}