const paths={
 down:'M12 3v16m-6-6 6 6 6-6', download:'M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
 left:'m14 6-6 6 6 6', right:'m10 6 6 6-6 6', arrow:'M3 12h17m-7-7 7 7-7 7',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14',
 mute:'M2 9h4l6-5v16l-6-5H2zM16 10l5 5m0-5-5 5',
 pause:'M9 6v12m6-12v12', play:'M7 5v14l11-7z',
 morning:'M2 17h20M5 21h14M7 14a5 5 0 1 1 10 0M2 13h1m18 0h1M4 6l2 2m14-2-2 2m-6-2V1m-2 2 2-2 2 2',
 midday:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 19l-1.5-1.5M19 5l-1.5 1.5M5 19l1.5-1.5',
 evening:'M2 17h20M5 21h14M7 15a5 5 0 0 1 10 0M2 14h1m18 0h1M4 7l2 2m14-2-2 2M12 2v5m-2-2 2 2 2-2',
 night:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14ZM18 2v5m-2.5-2.5h5',
 menu:'M3 8h18M3 16h18', close:'M5 5l14 14M19 5 5 19',
 snow:'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11m-16-12 1.3 3.6-3.8.8m18 4.2-3.8.8 1.3 3.6M2.5 17.5l19-11m-16 12 1.3-3.6-3.8-.8m18-4.2-3.8-.8 1.3-3.6'
}
export function Icon({name,size=21}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
export function Brand(){
 return <a className="brand" href="#top"><img src="assets/app-icon.webp?v=santa" width="44" height="44" alt=""/>Pocket Money</a>
}
export function Badge({ios}){
 return <a className="badge" href={ios?'https://apps.apple.com/th/app/pocket-money-studio/id6828222041':'https://play.google.com/store/apps/details?id=com.naveebenz.pocket'} rel="noopener">
 {ios?<svg width="27" height="30" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.05 12.54c0-2.6 2.15-3.86 2.25-3.92-1.22-1.79-3.12-2.04-3.8-2.07-1.59-.16-3.14.95-3.94.95-.82 0-2.06-.94-3.4-.91-1.72.03-3.33 1.02-4.21 2.56-1.83 3.16-.47 7.81 1.29 10.37.88 1.25 1.91 2.65 3.25 2.6 1.3-.05 1.8-.83 3.37-.83 1.55 0 2.02.83 3.38.8 1.41-.02 2.29-1.26 3.13-2.52.99-1.44 1.39-2.85 1.41-2.92-.03-.01-2.7-1.04-2.73-4.11ZM14.49 4.87c.71-.88 1.2-2.07 1.07-3.28-1.04.05-2.35.72-3.1 1.58-.66.75-1.25 1.99-1.1 3.15 1.18.09 2.38-.59 3.13-1.45Z"/></svg>:
 <svg width="25" height="28" viewBox="0 0 24 26" aria-hidden="true"><path fill="#36bcff" d="M2 1L14 13 2 25Q1 25 1 23V3Q1 1 2 1Z"/><path fill="#42d985" d="M2 1Q3 0 5 1L18 9 14 13Z"/><path fill="#ff5155" d="M2 25Q3 26 5 25L18 17 14 13Z"/><path fill="#ffcb43" d="M18 9l5 3q1 1 0 2l-5 3-4-4Z"/></svg>}
 <span><small>{ios?'Download on the':'GET IT ON'}</small>{ios?'App Store':'Google Play'}</span></a>
}
export function Label({children}){return <div className="label"><Icon name="snow" size={18}/>{children}</div>}

