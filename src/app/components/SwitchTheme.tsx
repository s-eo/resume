'use client';

import {ChangeEventHandler, useCallback, useState} from "react";

export default function SwitchTheme() {
// TODO set initial value from system. Add to another screens.
    const [isDark, setDark] = useState(false);
    const switchHandler: ChangeEventHandler<HTMLInputElement> = useCallback((event) => {
        const isDarkNow = event?.target?.checked || false;

        // TODO use result boolean value and set one source of truth
        document.getElementsByTagName('html').item(0)?.classList.toggle('dark');
        setDark(isDarkNow);
    }, []);

    return (
        <div>
            <style>{`
                input:checked + img { transform: none; filter: invert(1); }
                .switch:has(input:checked) .day { visibility: hidden; }
                .switch:has(input:not(:checked)) .night { visibility: hidden; }
            `}</style>
            <label className="switch cursor-pointer relative">
                <input type="checkbox" checked={isDark} onChange={switchHandler} className="hidden darkMode"/>
                <img src="/switch.png" className="h-16 rotate-180"/>
                <img src="/night.png" className="night h-4 absolute right-2 top-6 invert"/>
                <img src="/day.png" className="day h-4 absolute left-2 top-6"/>
            </label>
        </div>
    );
}