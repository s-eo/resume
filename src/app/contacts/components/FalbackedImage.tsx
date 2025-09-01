import Image from "next/image";
import Link from "next/link";
import {SyntheticEvent, useCallback, useRef} from "react";

const defaultImgSrc = '/link.png';

const FalbackedImage = ({ name, url }: { name: string, url: string }) => {
    const isDefault = useRef(false);

    const handleError = useCallback((event: SyntheticEvent<HTMLImageElement>) => {
        try {
            // try ones to set default icon
            if (!isDefault.current) {
                event.currentTarget.src = defaultImgSrc;
                isDefault.current = true;
            }
        } catch (e) { console.error(e); }
    }, []);

    const handleError2 = useCallback((event: SyntheticEvent<HTMLImageElement>) => {
        try {
            // try ones to set default icon
            // in case when no icon for social media resource was found
            const target = event.currentTarget as HTMLImageElement;
            if (!target.dataset.src) {
                target.src = defaultImgSrc;
                target.dataset.src = 'new';
            }
        } catch (e) { console.error(e); }
    }, []);

    return (
        <Link href={url}>
            <Image src={"/" + name + ".png"}
                   className="overflow-ellipsis"
                   alt={"Link to social media " + name}
                   width="32"
                   height="32"
                   onError={handleError}
                   unoptimized={true}
            />
        </Link>
    )
}

export default FalbackedImage;