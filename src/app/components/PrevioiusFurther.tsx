import Link from "next/link";

function Go({ url, left = 0, right = 0, fwd = false }: { url: string, right?: number, left?: number, fwd?: boolean }) {
    const positionStyle = ` left-${left} right-${right}`;
    const borderStyle = fwd ? ` border-t-4 border-r-4 left-3.5` : ` border-b-4 border-l-4  left-4`;

    return (
        <Link href={url}>
            <style>{`
                /* Navigation button */
                .btn {
                    border: none;
                    cursor: pointer;
                    transition: all 250ms;
  
                    background: #f0f0f0;
                    color: #242424;
                    transform: translateY(0);
                    box-shadow:
                    inset 0 1px 0 0 #f4f4f4,
                    0 1px 0 0 #efefef,
                    0 2px 0 0 #ececec,
                    0 4px 0 0 #e0e0e0,
                    0 5px 0 0 #dedede,
                    0 6px 0 0 #dcdcdc,
                    0 7px 0 0 #cacaca,
                    0 7px 8px 0 #cecece;
                }

                .btn:hover {
                    transform: translateY(4px);
                    box-shadow:
                    inset 0 1px 0 0 #f4f4f4,
                    0 1px 0 0 #efefef,
                    0 1px 0 0 #ececec,
                    0 2px 0 0 #e0e0e0,
                    0 2px 0 0 #dedede,
                    0 3px 0 0 #dcdcdc,
                    0 4px 0 0 #cacaca,
                    0 4px 6px 0 #cecece;
                }`}
            </style>
            <div className={"btn absolute w-12 h-12 rounded-full z-50 top-1/2" + positionStyle}>
                <div className={"relative w-4 h-4 top-5 border-black rotate-45" + borderStyle}></div>
            </div>
        </Link>
    )
}

export const Previous = ({ url }: { url: string })=>
    <Go url={url} left={4}/>
export const Further = ({ url }: { url: string })=>
    <Go url={url} right={8} fwd={true}/>