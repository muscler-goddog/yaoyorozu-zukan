/* 一覧カード用シンボル：概念・哲学・エネルギーの存在ごとの線画（24×24・stroke）。
   entsym.js の ES_ICON に足して使う。ES_BY_ID は「存在のid → 絵柄」。ここにない存在は従来どおり名前・タグ・分類から選ぶ。 */
const ES_CHAKRA=(n,r0,r1,inner,extra="")=>{
 const w=Math.min(2.2,Math.PI*(r0+1)/n*.62),m=(r0+r1)/2;
 const pet=`M12 ${12-r0}Q${+(12-w*1.7).toFixed(2)} ${12-m} 12 ${12-r1}Q${+(12+w*1.7).toFixed(2)} ${12-m} 12 ${12-r0}Z`;
 let g="";for(let i=0;i<n;i++)g+=`<path d="${pet}" transform="rotate(${+(i*360/n+(n===2?90:0)).toFixed(2)} 12 12)"/>`;
 return `<g stroke-width="1.2">${g}</g><circle cx="12" cy="12" r="${r0-.8}"/>${inner}${extra}`};
const ES_IDEA_ICON={
 /* 概念：感情 */
 tear:'<path d="M12 2.5C9.5 6.5 7.5 9 7.5 12a4.5 4.5 0 0 0 9 0C16.5 9 14.5 6.5 12 2.5Z"/><path d="M9.8 12.6a2.2 2.2 0 0 0 1.6 2"/><path d="M5 19.5c2-1 4-1 5 0s3 1 4 0 3-1 5 0" stroke-width="1.3"/>',
 anger:'<path d="M4 4c4 0 6.5 2.5 6.5 6.5M20 4c-4 0-6.5 2.5-6.5 6.5M4 20c4 0 6.5-2.5 6.5-6.5M20 20c-4 0-6.5-2.5-6.5-6.5" stroke-width="2"/>',
 solitude:'<circle cx="12" cy="9.5" r="2.4"/><path d="M8 19c0-3.5 1.6-5.5 4-5.5s4 2 4 5.5Z"/><circle cx="12" cy="12" r="10.2" stroke-dasharray=".5 3" stroke-width="1.8"/>',
 unease:'<circle cx="10.8" cy="12" r="7"/><circle cx="13.4" cy="12" r="7" stroke-dasharray="2 2.2"/><path d="M12 8.3v4.4M12 15.6h.01" stroke-width="2"/>',
 joy:'<circle cx="12" cy="13" r="7.5"/><path d="M9 11h.01M15 11h.01" stroke-width="2.4"/><path d="M8.5 14.5c1 2.2 5.5 2.2 7 0"/><path d="M4 4.5l1 2M20 4.5l-1 2M12 1.5v2.5" stroke-width="1.5"/>',
 hope:'<path d="M3 19h18M6.5 19a5.5 5.5 0 0 1 11 0"/><path d="M12 5v3M4.8 8.8l1.8 1.8M19.2 8.8l-1.8 1.8M2.5 14h2.5M19 14h2.5"/><path d="M8 22h8" stroke-width="1.2"/>',
 jealousy:'<path d="M2.5 15.5S6 10.500 12 10.500s9.500 5 9.500 5-3.500 5-9.500 5-9.500-5-9.500-5Z"/><circle cx="16.500" cy="15.500" r="2.400" fill="currentColor"/><path d="M4.500 4.500l10 3" stroke-width="2"/>',
 /* 概念：時間・運命 */
 hourglass:'<path d="M6 3h12M6 21h12M7.5 3c0 5.5 4.5 6 4.5 9s-4.5 3.5-4.5 9M16.5 3c0 5.5-4.5 6-4.5 9s4.5 3.5 4.5 9"/><path d="M10 19h4l-2-2.5Z" fill="currentColor"/>',
 past:'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.5h4.5"/><path d="M12 7.5v5l3.2 2"/>',
 future:'<path d="M5 21 10 11M19 21l-5-10M12 21v-1.5M12 17.5V15M12 13v-1"/><path d="m12 2 1.4 3 3.1.4-2.3 2.1.6 3.1L12 9l-2.8 1.6.6-3.1L7.5 5.4l3.1-.4Z"/>',
 eternity:'<path d="M12 12c-2-3.3-4-4.5-6.2-4.5a4.5 4.5 0 0 0 0 9c2.2 0 4.2-1.2 6.2-4.5s4-4.5 6.2-4.5a4.5 4.5 0 0 1 0 9c-2.2 0-4.2-1.2-6.2-4.5Z"/>',
 rebirth:'<path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6"/><path d="M18 2.5v4.5h-4.5M6 21.5V17h4.5"/><path d="M12 15v-3.5M12 11.5c-2.2 0-3.2-1-3.2-3 2.2 0 3.200 1 3.2 3Zm0 0c2.2 0 3.200-1 3.200-3-2.2 0-3.200 1-3.200 3Z"/>',
 dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/>',
 death:'<path d="M8.5 21h7V12h-7Z"/><path d="M12 12V9.5"/><path d="M12 8c-1.8-1.5 1.8-2.4 0-4s1.8-2 0-3" stroke-width="1.3"/><path d="M6 21h12"/>',
 sprout:'<path d="M12 21v-9"/><path d="M12 13C7.5 13 5.5 10 5.5 6.5 10 6.500 12 9 12 13Zm0 3c3.500 0 6.500-2 6.500-6.500C14.500 9.500 12 12 12 16Z"/><path d="M7.500 21h9"/>',
 egg:'<path d="M12 2.500c-4 0-6.500 5.500-6.500 10a6.500 6.500 0 0 0 13 0c0-4.500-2.500-10-6.500-10Z"/><path d="m5.800 13.500 2.700-2.200 2.300 2.200 2.300-2.200 2.700 2.200 1.400-1.200"/>',
 cane:'<path d="M9.500 21V9.500a4 4 0 1 1 8 0v.8"/><path d="M5 21h9M16 15.500c2 0 3.500 1.200 3.500 3.200-2 0-3.500-1.200-3.500-3.200Z"/>',
 braid:'<path d="M7 2.500c0 6 10 6.500 10 12.500 0 3-2 4.500-4 6.500"/><path d="M17 2.500c0 6-10 6.500-10 12.500 0 3 2 4.500 4 6.500"/>',
 chaos:'<path d="M3.500 14c1-7 5-9.500 7-5.500s-4.500 6.500-2.500 8.500 8-2 9.500-8.500-5-3.500-3 1.500 4 4 6 6"/><circle cx="19" cy="5" r=".9" fill="currentColor"/><circle cx="5" cy="19" r=".9" fill="currentColor"/>',
 /* 概念：心・意識 */
 intuition:'<path d="M2.500 15S6 10 12 10s9.500 5 9.500 5-3.500 5-9.500 5-9.500-5-9.500-5Z"/><circle cx="12" cy="15" r="2.500"/><path d="M12 2v4M6 4l1.800 3M18 4l-1.800 3"/>',
 soul:'<path d="M12 2.500c3.500 3 5.500 6.500 5.500 10a5.500 5.500 0 0 1-11 0c0-3.500 2-7 5.500-10Z"/><path d="M9.800 12.500h.01M14.200 12.500h.01" stroke-width="2.300"/><path d="M10.500 16c.9.7 2.100.7 3 0"/><path d="M6.500 17c-2 1-3 2.500-3 4.500" stroke-width="1.300"/>',
 fade:'<path d="M12 4a8 8 0 0 0 0 16"/><path d="M12 4v16" stroke-dasharray="1 2.500"/><circle cx="14.500" cy="6.500" r=".9" fill="currentColor"/><circle cx="17" cy="10" r=".8" fill="currentColor"/><circle cx="16" cy="14.500" r=".7" fill="currentColor"/><circle cx="19" cy="17" r=".6" fill="currentColor"/><circle cx="19.500" cy="7" r=".6" fill="currentColor"/>',
 mind:'<path d="M8 21v-3.500C5.500 16 4.500 13.500 5 10.500a7 7 0 0 1 14 1c0 2-1.500 3-2 4.500V21Z"/><circle cx="12" cy="11" r="2.200"/><path d="M12 6.500v1M16 9l-.8.6M8 9l.8.6M16.600 13l-.9-.3M7.400 13l.9-.3" stroke-width="1.300"/>',
 dream:'<path d="M14.500 3a8.500 8.500 0 1 0 6.500 13 7 7 0 0 1-6.500-13Z"/><path d="M18 3.500v4M16 5.500h4"/><circle cx="21" cy="11" r=".8" fill="currentColor"/>',
 memory:'<path d="m12 3-9 4.800 9 4.800 9-4.800Z"/><path d="m3 12 9 4.800 9-4.800M3 16.200 12 21l9-4.800"/>',
 iceberg:'<path d="M9 10 12 3.500l3 6.500"/><path d="M2 10h20" stroke-dasharray="2.500 2"/><path d="M6.500 10h11l-1.500 8.500-4 2.500-5-2.800Z" fill="currentColor" fill-opacity=".18"/>',
 /* 概念：人生・価値 */
 truth:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/><circle cx="12" cy="12" r="1.800"/>',
 order:'<path d="M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"/>',
 harmony:'<circle cx="12" cy="12" r="9"/><path d="M12 3a4.500 4.500 0 0 1 0 9 4.500 4.500 0 0 0 0 9"/><circle cx="12" cy="7.500" r="1" fill="currentColor"/><circle cx="12" cy="16.500" r="1"/>',
 growth:'<path d="M3 21h4.500v-4.500H12V12h4.500V7.500H21"/><path d="M14 3h7v7"/><path d="M15.500 8.500 21 3"/>',
 rainbow:'<path d="M2.500 19a9.500 9.500 0 0 1 19 0M6 19a6 6 0 0 1 12 0M9.500 19a2.500 2.500 0 0 1 5 0"/><path d="M3 5l1 2M20.500 5l-1 2M12 3v2.500" stroke-width="1.500"/>',
 duty:'<path d="M12 3 4.500 6v6c0 4.500 3 7.500 7.500 9 4.500-1.500 7.500-4.500 7.500-9V6Z"/><path d="m8.500 12 2.500 2.500L16 9.500"/>',
 feather:'<path d="M20.500 3.500C10 3 5.500 9 5.500 16.500L3 21"/><path d="M20.500 3.500c0 7-4.500 12-12 12.500"/><path d="M9 12.500h6M11.500 9.500h5"/>',
 effort:'<path d="M2 21 9.500 8l4 6.500 2.500-3.500 6 10Z"/><path d="M9.500 8V2.500l5 1.700-5 1.800"/>',
 /* 概念：哲学（観念） */
 shadow:'<circle cx="9" cy="6.500" r="2.800"/><path d="M3.500 19c0-4.500 2.500-7 5.500-7s5.500 2.500 5.500 7Z"/><path d="M15 8.500a2.800 2.800 0 0 1 4 2.500 2.800 2.800 0 0 1-1.800 2.500c2.500.8 3.800 3 3.800 5.500h-4" fill="currentColor" fill-opacity=".35"/>',
 persona:'<path d="M4.500 5.500c4.500-2 10.500-2 15 0v6c0 5-3.200 8.500-7.500 8.500s-7.500-3.500-7.500-8.500Z"/><path d="M7.800 10.500q1.500-1 3 0M13.200 10.500q1.500-1 3 0"/><path d="M8.500 14.500c1 2.500 6 2.500 7 0"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.500"/><path d="M12 3v6.500M12 14.500V21M4.200 7.500l5.600 3.200M14.200 13.300l5.600 3.200M4.200 16.500l5.600-3.200M14.200 10.700l5.600-3.200"/>',
 idea:'<path d="M12 2.500 17.500 8 12 13.500 6.500 8Z"/><path d="M12 5.500v5M9.500 8h5" stroke-width="1"/><path d="M3.500 19c1.500-1.500 3-1.500 4.500 0s3 1.500 4 0 3-1.500 4.500 0 3 1.500 4 0" stroke-dasharray="2 1.600" stroke-width="1.300"/>',
 dao:'<path d="M6.500 21C12 18.500 4.500 15 9.500 11.500s.5-5 3.500-9"/><path d="M17.500 21c-5-2 2-5.500-2.500-9s0-5.500-1.500-9.500" stroke-dasharray="1.500 2"/>',
 logos:'<path d="M3.500 4.500h17v11.500H11l-4.500 4v-4h-3Z"/><path d="M7.500 8.500h9M7.500 12h5.500"/>',
 sync:'<circle cx="5.500" cy="16" r="2.800"/><circle cx="18.500" cy="16" r="2.800"/><path d="M5.500 13.200C5.500 4 18.500 4 18.500 13.200" stroke-dasharray="1.500 2.200"/><path d="m12 3.500.8 1.700 1.800.3-1.300 1.200.3 1.800L12 7.600l-1.600.9.300-1.800-1.300-1.200 1.800-.3Z" fill="currentColor"/>',
 recur:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20.500 3v4.500H16"/><path d="M9.500 8.500h5M9.500 15.500h5M9.500 8.500l5 7M14.500 8.500l-5 7"/>',
 ensou:'<path d="M12.500 3.200A9 9 0 1 0 20.800 9.500" stroke-width="2.200"/><path d="M20.800 9.500c.3-1.200.1-2.800-.8-4" stroke-width="1" opacity=".6"/>',
 net:'<circle cx="12" cy="4.500" r="2"/><circle cx="4.500" cy="18" r="2"/><circle cx="19.500" cy="18" r="2"/><circle cx="12" cy="13" r="1.600" fill="currentColor"/><path d="m11 6.300-5.500 9.900M13 6.300l5.500 9.900M6.500 18h11M12 6.500v5M10.600 14.200l-4.200 2.600M13.400 14.200l4.200 2.600"/>',
 /* 哲学者 */
 leap:'<path d="M2 21v-6h6M22 21v-6h-6"/><path d="M6.500 12.500C8 3.500 16 3.500 17.500 12.500" stroke-dasharray="1.500 2.200"/><circle cx="12" cy="6.200" r="1.500" fill="currentColor"/><path d="m16 11.500 1.500 1.500 1.600-1.800"/>',
 nondual:'<circle cx="12" cy="12" r="9"/><path d="M5 12c2-2.500 3-2.500 5 0s3 2.500 5 0 2.500-2.500 4 0"/><circle cx="12" cy="7" r="1.200" fill="currentColor"/>',
 bamboo:'<path d="M12 2v20M9.500 8h5M9.500 15h5"/><path d="M12 6c3 0 5-1.500 7-4-.5 3-3 5-7 5ZM12 13c-3 0-5-1.500-7-4 .5 3 3 5 7 5Z"/>',
 stars_heart:'<path d="m7 2.500.9 1.900 2.100.3-1.500 1.500.4 2.100L7 7.300 5.100 8.300l.4-2.100L4 4.700l2.100-.3Z"/><circle cx="16" cy="4" r=".9" fill="currentColor"/><circle cx="19.500" cy="8" r=".9" fill="currentColor"/><circle cx="13.500" cy="8.500" r=".8" fill="currentColor"/><path d="M12 21c-5-3.500-7-6-6-8.500s4-2.500 6 .5c2-3 5-3 6-.5s-1 5-6 8.500Z"/>',
 lightning_peak:'<path d="M2 21 8 10l4 5 3-4.500 7 10.500Z"/><path d="m15 2-3.500 5h3.500L12 12" />',
 rosecross:'<path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4.200" fill="currentColor" fill-opacity=".15"/><circle cx="12" cy="12" r="1.500"/><circle cx="12" cy="12" r="7.500" stroke-dasharray="1 2.600" stroke-width="1.200"/>',
 scroll_quill:'<path d="M6 3h11a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H8a3 3 0 0 0 3-3v-1H5V5a2 2 0 0 1 1-2Z"/><path d="M9 8h7M9 11.500h7"/>',
 emanation:'<circle cx="12" cy="4.500" r="2.200"/><path d="M12 8v3M8.500 7.500 5 11.500M15.500 7.500l3.500 4"/><path d="M3.500 14.500c5 2.500 12 2.500 17 0M6 19c4 2 8 2 12 0"/>',
 clearing:'<path d="M5 21v-5M3 16l2-6 2 6ZM3.500 12l1.500-5 1.500 5"/><path d="M19 21v-5M17 16l2-6 2 6ZM17.500 12 19 7l1.500 5"/><circle cx="12" cy="9.500" r="3.500"/><path d="M12 15v6M10 21h4M12 3v1" stroke-width="1.200"/>',
 caduceus:'<path d="M12 3v18"/><path d="M12 6c-3.500-.5-6-2-8-3 1 3 4 5 8 5 4 0 7-2 8-5-2 1-4.500 2.500-8 3Z" stroke-width="1.200"/><path d="M12 9c-4 2-4 4 0 6s4 4 0 6M12 9c4 2 4 4 0 6s-4 4 0 6" stroke-width="1.300"/><circle cx="12" cy="2.800" r="1" fill="currentColor"/>',
 jungmandala:'<circle cx="12" cy="12" r="9.500"/><rect x="6.500" y="6.500" width="11" height="11" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="3"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4" stroke-width="1.200"/>',
 grapes:'<path d="M12 3.500c.5-1 2-1.500 3.500-1M12 3.500v3.500M14 4c1.500 0 3 .8 3.500 2.200-1.600.4-3-.2-3.500-2.200Z"/><circle cx="8.500" cy="9.500" r="2.300"/><circle cx="12.800" cy="9.500" r="2.300"/><circle cx="16.200" cy="11.300" r="1.800" opacity="0"/><circle cx="10.500" cy="13.800" r="2.300"/><circle cx="14.800" cy="13.800" r="2.300"/><circle cx="12.600" cy="18" r="2.300"/>',
 lens:'<path d="M12 3.500c-5 4-5 13 0 17 5-4 5-13 0-17Z"/><path d="M2 8.500h5.200M2 12h4.500M2 15.500h5.200M16.800 12H22M17.500 9l4 3-4 3" stroke-width="1.300"/>',
 syllogism:'<path d="M12 4 4 19h16Z"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/>',
 laurel:'<path d="M12 21C5 19.500 3 13 5 5.500M12 21c7-1.500 9-8 7-15.500"/><path d="M5.500 8.500 3 7.500M5 12.500l-2.500-.5M6.500 16.500l-2-1M18.500 8.500l2.500-1M19 12.500l2.500-.5M17.500 16.500l2-1" stroke-width="1.300"/><path d="M12 13v3M10.500 14.500h3" stroke-width="1.300"/>',
 integral:'<path d="M15.500 3.500c-3-1-4 .8-4 3.500v10c0 2.700-1 4.500-4 3.500"/><circle cx="17.500" cy="3.500" r=".8" fill="currentColor"/><circle cx="6.500" cy="20.500" r=".8" fill="currentColor"/>',
 question:'<path d="M4 4.500h16v12H11.500L7 21v-4.500H4Z"/><path d="M9.800 9.500a2.300 2.300 0 1 1 3.300 2c-.8.500-1.100 1-1.100 1.800M12 15.200h.01" stroke-width="1.700"/>',
 door:'<path d="M5.500 21V3.500h8.500V21M3 21h18"/><path d="m14 5.500 5 1.600v12.400l-5 1.500"/><circle cx="11.500" cy="12.500" r=".9" fill="currentColor"/>',
 butterfly:'<path d="M12 7.500v11"/><path d="M12 12C8.500 4 3 5 4 10.500c.5 3 4 3.500 8 1.500Zm0 0c3.500-8 9-7 8-1.500-.5 3-4 3.500-8 1.500Z"/><path d="M12 13.500c-3.500 0-5 2.500-4.500 5 1.500 1 4 0 4.500-5Zm0 0c3.500 0 5 2.500 4.500 5-1.500 1-4 0-4.500-5Z"/><path d="M10.500 6 9 3.500M13.500 6 15 3.500"/>',
 basho:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="6" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="2.300"/>',
 pythagoras:'<path d="M9 9v7h7Z"/><path d="M2 9h7v7H2ZM9 16h7v7H9Z"/><path d="m9 9 7 7 7-7-7-7Z"/>',
 vital:'<path d="M5.500 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500M12 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500M18.500 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500" stroke-width="1.500"/>',
 dish:'<path d="M4 12h16l-2.500 7.500h-11Z"/><path d="M12 2.500V7M5.500 4.500l2.200 3M18.500 4.500l-2.200 3M3 8.500l3 1.500M21 8.500 18 10"/>',
 dialectic:'<path d="M4.500 21 10.500 10.500M19.500 21 13.500 10.500"/><path d="M12 9.500V3M8.500 6.500 12 3l3.500 3.500"/><circle cx="12" cy="13.500" r="1.400" fill="currentColor"/>',
 well:'<ellipse cx="12" cy="14" rx="7" ry="3"/><path d="M5 14v5c0 2.200 14 2.200 14 0v-5M8 14V5h8v9M12 5v4.500M10 3.500h4"/>',
 flask:'<path d="M9.500 3h5M10.500 3v6.500L4.500 19a2 2 0 0 0 1.700 3h11.600a2 2 0 0 0 1.700-3l-6-9.500V3"/><path d="M7.500 15h9"/><circle cx="11" cy="18.500" r=".9" fill="currentColor"/><circle cx="14.500" cy="17" r=".7" fill="currentColor"/>',
 portal:'<path d="M4.500 21V11a7.500 7.500 0 0 1 15 0v10M2.500 21h19"/><path d="m12 7.500.9 2 2.200.3-1.600 1.500.4 2.200-1.900-1.100-1.900 1.100.4-2.200L8.900 9.800l2.200-.3Z"/>',
 stoa:'<path d="M12 2.500 3.500 7.500h17Z"/><path d="M5 7.500h14M7 10.500v8M12 10.500v8M17 10.500v8M4.500 21h15M5.500 18.500h13"/>',
 cartesian:'<path d="M3.500 3.500v17h17"/><path d="M3.500 9.500H14M14 9.500v11" stroke-dasharray="1.500 2"/><circle cx="14" cy="9.500" r="2" fill="currentColor"/>',
 solids:'<path d="m12 2.500 8.500 4.800v9.400L12 21.500l-8.500-4.800V7.300Z"/><path d="m12 12 8.500-4.700M12 12 3.500 7.300M12 12v9.500"/>',
 sphere:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 spearshield:'<path d="M12 6 5.500 8.500v4.500c0 3.700 2.600 6 6.500 7.500 3.900-1.500 6.500-3.800 6.500-7.500V8.500Z"/><path d="M3.500 21 19.500 5M16 3.500h4.500V8"/>',
 elements:'<path d="M7 2.500l3.500 6h-7Z"/><path d="M13.500 2.500h7l-3.500 6Z"/><path d="M7 14.500l3.500 6h-7ZM4.700 18h4.600"/><path d="M13.500 14.500h7L17 20.500ZM15.200 17.500h3.600"/>',
 porcupine:'<path d="M3.500 18c0-6 3.500-9.500 9-9.500 4.500 0 7.500 3.500 8 9.500Z"/><path d="M6.500 10 5 6M9.500 8.200 9 4M13 8l1-4M16.500 9.500 18.500 6.500M19.500 12.500l2.500-2"/><circle cx="18.800" cy="15" r=".8" fill="currentColor"/><path d="M3 21h18" stroke-width="1.200"/>',
 fan:'<path d="m12 21-9-12.500c5-5.500 13-5.500 18 0Z"/><path d="m12 21-4.500-14M12 21l4.500-14M12 21 5.500 10M12 21l7-11"/>',
 wall:'<path d="M3 21V9.500h3.500V6h3v3.500h5V6h3v3.500H21V21Z"/><path d="M9.800 21v-5.500a2.200 2.200 0 0 1 4.400 0V21"/>',
 /* エネルギー：音・周波数 */
 fork:'<path d="M8.500 2.500v8a3.500 3.500 0 0 0 7 0v-8M12 14v7.500"/><path d="M4.500 5.500c-1 1.500-1 3.500 0 5M19.500 5.500c1 1.500 1 3.500 0 5" stroke-width="1.200"/>',
 schumann:'<circle cx="12" cy="12" r="5"/><path d="M7 12h10M12 7c-2 2.500-2 7.500 0 10M12 7c2 2.500 2 7.500 0 10" stroke-width="1.200"/><circle cx="12" cy="12" r="8" stroke-dasharray="2 2.500" stroke-width="1.200"/><circle cx="12" cy="12" r="10.500" stroke-dasharray="1 3" stroke-width="1.200"/>',
 overtone:'<path d="M2 6.500c1.500-3.500 3-3.500 4.500 0s3 3.500 4.500 0 3-3.500 4.500 0 3 3.500 4.500 0" stroke-width="1.200" opacity=".6"/><path d="M2 12c.75-3 1.500-3 2.250 0s1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0"/><path d="M2 18c.4-2.500.8-2.500 1.200 0s.8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0" stroke-width="1.200" opacity=".6"/>',
 bell:null,
 bowl:'<path d="M3 11h18c0 5-3.500 8.500-9 8.500S3 16 3 11Z"/><path d="M8 21.500h8"/><path d="M16.500 3.500 20.500 7" stroke-width="2"/><path d="M9 7c1-1 2-1 3 0M12 5c1-1.500 2.500-1.500 3.500 0" stroke-width="1.200"/>',
 solfeggio:'<path d="M3.500 15v3M7 12v9M10.500 7v14M14 10v8M17.500 13v5M21 14.500v1.500" stroke-width="2"/>',
 /* エネルギー：気・オーラ */
 mana:'<path d="M12 2.500c.8 5 2.500 7 8 8.500-5.500 1.500-7.200 3.500-8 9-.8-5.500-2.500-7.500-8-9 5.500-1.500 7.200-3.500 8-8.500Z"/><circle cx="12" cy="11" r="2" fill="currentColor"/><path d="M19.500 3.500v3M18 5h3M4.500 18v3M3 19.500h3" stroke-width="1.200"/>',
 aura:'<circle cx="12" cy="9.500" r="2.800"/><path d="M7 20c0-4 2-6.500 5-6.500s5 2.500 5 6.500Z"/><path d="M4 21c-1-6 .5-15 8-15.500M20 21c1-6-.5-15-8-15.500" stroke-dasharray="1.500 2.500" stroke-width="1.300"/>',
 qi:'<path d="M12 12a1 1 0 1 1 1.500.9 2.600 2.600 0 1 1-3.800-2.800 4.600 4.600 0 1 1 6.200 6.500A6.800 6.800 0 0 1 5.500 12"/><path d="M5.500 12c0-5 4-8.500 9-8.500" stroke-width="1.300" opacity=".7"/>',
 prana:'<path d="M12 3v9"/><path d="M12 12c-2.500 1-3.500 3-3.500 6 0 2-3.500 2-4.500-.5-.5-4.500 1.500-9.500 5-12M12 12c2.500 1 3.500 3 3.500 6 0 2 3.500 2 4.500-.5.500-4.500-1.500-9.500-5-12"/><path d="M12 3c-.5-1 1.500-1.500 1.500 0" stroke-width="1.200"/>'
};
delete ES_IDEA_ICON.bell;
/* 七つのチャクラ：花びらの数が違う（4・6・10・12・16・2・千）。中の図形も伝統の形に近づけた */
Object.assign(ES_IDEA_ICON,{
 ch1:ES_CHAKRA(4,5.6,10.8,'<path d="M10 10h4v4h-4Z"/>'),
 ch2:ES_CHAKRA(6,5.6,10.8,'<path d="M13.300 9.300a3 3 0 1 0 0 5.400 2.300 2.300 0 0 1 0-5.400Z"/>'),
 ch3:ES_CHAKRA(10,6,10.8,'<path d="M9.500 10.200h5L12 14.300Z"/>'),
 ch4:ES_CHAKRA(12,6,10.8,'<path d="M12 9.500l2.200 3.800H9.800ZM12 14.500l-2.200-3.800h4.400Z" stroke-width="1"/>'),
 ch5:ES_CHAKRA(16,6.2,10.8,'<circle cx="12" cy="12" r="1.800"/>'),
 ch6:ES_CHAKRA(2,5.2,10.8,'<circle cx="12" cy="12" r="1.600" fill="currentColor"/>','<path d="M2 12h3M19 12h3" stroke-width="1.200"/>'),
 ch7:ES_CHAKRA(24,6.800,10.900,'<circle cx="12" cy="12" r="1.500" fill="currentColor"/>','<circle cx="12" cy="12" r="4" stroke-dasharray="1 1.800" stroke-width="1.200"/>')
});
const ES_BY_ID={
 notionsadness:"tear",notionanger:"anger",notionsolitude:"solitude",notionanxiety:"unease",notionjoy:"joy",notionhope:"hope",notionjealousy:"jealousy",
 notiontime:"hourglass",notionpast:"past",notionfuture:"future",notioneternity:"eternity",notionrebirth:"rebirth",notionchance:"dice",notiondeath:"death",notionlife:"sprout",notionbirth:"egg",notionaging:"cane",notionfate:"braid",notionchaos:"chaos",
 notionintuition:"intuition",notionsoul:"soul",notionforgetting:"fade",notionconsciousness:"mind",notiondreaming:"dream",notionmemory:"memory",notionunconscious:"iceberg",
 notiontruth:"truth",notionorder:"order",notionharmony:"harmony",notiongrowth:"growth",notionhappiness:"rainbow",notionresponsibility:"duty",notionfreedom:"feather",notioneffort:"effort",
 notionpersona:"persona",notionshadow:"shadow",notionsamsara:"wheel",notionidea:"idea",notiondao:"dao",notionlogos:"logos",notionsynchronicity:"sync",notioneternalreturn:"recur",notionemptiness:"ensou",notiondependentorigination:"net",
 thinkerkierkegaard:"leap",thinkershankara:"nondual",thinkerwangyangming:"bamboo",thinkerkant:"stars_heart",thinkernietzsche:"lightning_peak",thinkerrudolfsteiner:"rosecross",thinkerseneca:"scroll_quill",thinkerplotinus:"emanation",thinkerheidegger:"clearing",
 thinkerheraclitus:"fire",thinkergiordanobruno:"galaxy",thinkerhermestrismegistus:"caduceus",thinkerjung:"jungmandala",thinkerepicurus:"grapes",thinkerspinoza:"lens",thinkerparmenides:"sphere",thinkerhanfeizi:"spearshield",thinkerxunzi:"square",thinkeraristotle:"syllogism",
 thinkermarcusaurelius:"laurel",thinkerempedocles:"elements",thinkerleibniz:"integral",thinkersocrates:"question",thinkerschopenhauer:"porcupine",thinkersartre:"door",thinkerzhuxi:"book",thinkerzhuangzi:"butterfly",thinkernishidakitaro:"basho",thinkerpythagoras:"pythagoras",
 thinkerbergson:"vital",thinkerjakobboehme:"dish",thinkerhegel:"dialectic",thinkermencius:"well",thinkerparacelsus:"flask",thinkerkukishuzo:"fan",thinkerswedenborg:"portal",thinkerzenocitium:"stoa",thinkerdescartes:"cartesian",thinkerplato:"solids",thinkermozi:"wall",
 tuningfork:"fork",schumann:"schumann",overtone:"overtone",kane:"bell",singingbowl:"bowl",solfeggio:"solfeggio",
 mana:"mana",aura:"aura",ki:"qi",prana:"prana",
 muladhara:"ch1",svadhisthana:"ch2",manipura:"ch3",anahata:"ch4",vishuddha:"ch5",ajna:"ch6",sahasrara:"ch7"
};
ES_IDEA_ICON.square='<path d="M4 3.500v17h17"/><path d="M4 8h3M4 12.500h4.500M4 17h3M8.500 20.500V17.500M13 20.500v-3M17.500 20.500V17.500" stroke-width="1.300"/><path d="M4 3.500h5M21 20.500V15" opacity=".5"/>';
