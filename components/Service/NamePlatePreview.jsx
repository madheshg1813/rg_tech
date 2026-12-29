'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'

/*
 * Name plate preview (Chennai): type a name, pick a metal and a lettering
 * method, and send that choice on WhatsApp. It is a rough guide, and says so;
 * the real layout is drawn and approved before anything is made.
 *
 * Every metal here is one the page already lists. Cut-through letters show the
 * wall behind the plate, which is what laser-cut lettering looks like.
 */
const METALS = [
    { name: 'Brushed steel', face: 'linear-gradient(100deg,#c9ced4,#eef1f3 35%,#b9c0c7 60%,#e3e7ea)', ink: '#2b3138' },
    { name: 'PVD gold', face: 'linear-gradient(100deg,#c79a3b,#f3dc97 38%,#b98a2e 65%,#ecd082)', ink: '#3b2a06' },
    { name: 'Brass', face: 'linear-gradient(100deg,#b08d3c,#dcc279 40%,#a37f30 70%,#cfb263)', ink: '#33270a' },
    { name: 'Copper', face: 'linear-gradient(100deg,#a85f38,#e0a47e 40%,#99532e 70%,#d08e66)', ink: '#321505' },
    { name: 'Black powder coat', face: '#1d2024', ink: '#e8eaec' },
]
const METHODS = ['Engraved', 'Cut through']
const WALL = '#efe6d8'

const Choice = ({ legend, name, options, value, onChange, swatch }) => (
    <fieldset className="m-0 border-0 p-0">
        <legend className="mb-2 p-0 font-heading font-bold text-fg">{legend}</legend>
        <div className="flex flex-wrap gap-2">
            {options.map((o) => (
                <label
                    key={o}
                    className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${
                        o === value ? 'border-accent-ink bg-white text-fg ring-1 ring-accent-ink' : 'border-line bg-white text-fg-muted'
                    }`}
                >
                    <input
                        type="radio"
                        name={name}
                        value={o}
                        checked={o === value}
                        onChange={() => onChange(o)}
                        className="sr-only"
                    />
                    {swatch && <span aria-hidden="true" className="h-4 w-4 rounded-full border border-black/10" style={{ background: swatch(o) }} />}
                    {o}
                </label>
            ))}
        </div>
    </fieldset>
)

export default function NamePlatePreview() {
    const [text, setText] = useState('Lakshmi Illam')
    const [metalName, setMetal] = useState(METALS[0].name)
    const [method, setMethod] = useState(METHODS[0])

    const metal = METALS.find((m) => m.name === metalName)
    const cut = method === METHODS[1]
    const shown = text.trim() || 'Your name'
    const whatsapp =
        'https://wa.me/916380736439?text=' +
        encodeURIComponent(`Hi RG Tech, please quote a name plate. Text: ${shown}. Metal: ${metalName}. Lettering: ${method}.`)

    return (
        <section className="section border-t border-line bg-white">
            <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className="order-2 lg:order-1">
                    <h2 className="section-title text-fg">
                        See your name <span className="text-accent">on a plate</span>
                    </h2>
                    <div className="mt-6 grid gap-5">
                        <label className="block">
                            <span className="mb-2 block font-heading font-bold text-fg">Your text, in Tamil or English</span>
                            <input
                                type="text"
                                value={text}
                                maxLength={28}
                                onChange={(e) => setText(e.target.value)}
                                className="h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-fg outline-none focus:border-accent-ink focus:ring-2 focus:ring-accent-ink/20"
                            />
                        </label>
                        <Choice
                            legend="Metal"
                            name="plate-metal"
                            options={METALS.map((m) => m.name)}
                            value={metalName}
                            onChange={setMetal}
                            swatch={(o) => METALS.find((m) => m.name === o).face}
                        />
                        <Choice legend="Lettering" name="plate-method" options={METHODS} value={method} onChange={setMethod} />
                    </div>
                    <a href={whatsapp} className="btn btn-whatsapp mt-7">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" /> Get a quote for this plate
                    </a>
                </div>

                <div className="order-1 lg:order-2">
                    <div
                        className="flex aspect-[4/3] items-center justify-center rounded-2xl p-6 sm:p-10"
                        style={{ background: WALL }}
                    >
                        <div
                            className="relative flex aspect-[2/1] w-full items-center justify-center rounded-md px-8 shadow-[0_18px_30px_-12px_rgba(40,25,5,.55)]"
                            style={{ background: metal.face }}
                        >
                            {['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'].map((pos) => (
                                <span key={pos} aria-hidden="true" className={`absolute h-2.5 w-2.5 rounded-full ${pos}`} style={{ background: WALL }} />
                            ))}
                            <p
                                aria-live="polite"
                                className="m-0 max-w-full text-balance text-center font-heading font-extrabold leading-tight [overflow-wrap:anywhere]"
                                style={{
                                    fontSize: shown.length > 16 ? 'clamp(1.25rem,3.2vw,2.25rem)' : 'clamp(1.75rem,4.4vw,3.25rem)',
                                    color: cut ? WALL : metal.ink,
                                    textShadow: cut ? '0 -1px 0 rgba(0,0,0,.45)' : '0 1px 0 rgba(255,255,255,.35)',
                                }}
                            >
                                {shown}
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-sm text-fg-muted">
                        A rough guide only. We draw the real layout with your font, size and logo, and you approve it
                        before we make it.
                    </p>
                </div>
            </div>
        </section>
    )
}
