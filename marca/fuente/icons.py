# Generates the 3 logo directions as SVG strings
IND="#4B4FE0"; COR="#FF4F7B"; AMB="#FFB547"; INK="#14152B"; PAP="#F6F6FB"
def A():  # Barrido diagonal + plus
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">
<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="{IND}"/><stop offset=".42" stop-color="{IND}"/>
<stop offset=".58" stop-color="{COR}"/><stop offset="1" stop-color="{AMB}"/></linearGradient>
<clipPath id="r"><rect width="144" height="144" rx="34"/></clipPath></defs>
<g clip-path="url(#r)"><rect width="144" height="144" fill="url(#a)"/>
<path d="M-10 154 L154 -10 L154 6 L6 154Z" fill="#fff" opacity=".22"/>
<path d="M-10 136 L136 -10 L144 -10 L144 -2 L-2 144 L-10 144Z" fill="#fff" opacity=".12"/></g>
<path d="M62 38h20v24h24v20H82v24H62V82H38V62h24z" fill="#fff"/></svg>'''
def B():  # Dos clips superpuestos
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">
<defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{COR}"/><stop offset="1" stop-color="{AMB}"/></linearGradient>
<clipPath id="f"><rect x="54" y="50" width="70" height="56" rx="12"/></clipPath></defs>
<rect width="144" height="144" rx="34" fill="{INK}"/>
<rect x="20" y="34" width="70" height="56" rx="12" fill="{IND}"/>
<rect x="54" y="50" width="70" height="56" rx="12" fill="url(#b)"/>
<g clip-path="url(#f)"><rect x="20" y="34" width="70" height="56" rx="12" fill="#B8A2FF" opacity=".85"/></g>
<circle cx="112" cy="36" r="20" fill="#fff"/><path d="M109 26h6v7h7v6h-7v7h-6v-7h-7v-6h7z" fill="{INK}"/></svg>'''
def C():  # Monograma T+ con estelas
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">
<defs><linearGradient id="c" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="{IND}"/><stop offset="1" stop-color="{COR}"/></linearGradient></defs>
<rect width="144" height="144" rx="34" fill="url(#c)"/>
<rect x="18" y="46" width="22" height="8" rx="4" fill="#fff" opacity=".45"/>
<rect x="10" y="64" width="26" height="8" rx="4" fill="#fff" opacity=".3"/>
<rect x="22" y="82" width="16" height="8" rx="4" fill="#fff" opacity=".2"/>
<path d="M44 36h52v18H79v58H61V54H44z" fill="#fff"/>
<path d="M104 62h12v14h14v12h-14v14h-12V88H90V76h14z" fill="{AMB}"/></svg>'''
