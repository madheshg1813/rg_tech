"use client"
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import EnquiryForm from './EnquiryForm'

/*
 * The quote form as a popup, over whatever page the visitor is on.
 *
 * A native <dialog>: showModal() supplies the focus trap, Escape to close and
 * stacking above the sticky header and floating WhatsApp button.
 */
const EnquiryModal = ({ onClose }) => {
    const ref = useRef(null)

    useEffect(() => {
        const dialog = ref.current
        const root = document.documentElement
        const previous = root.style.overflow
        if (!dialog.open) dialog.showModal()
        // Focus the dialog, not a field, so a phone does not open its keyboard.
        dialog.focus()
        root.style.overflow = 'hidden'
        return () => {
            root.style.overflow = previous
        }
    }, [])

    return (
        <dialog
            ref={ref}
            tabIndex={-1}
            aria-labelledby="enquiry-title"
            onClose={onClose}
            // The panel fills the dialog, so a click on the dialog itself is
            // a click on the backdrop.
            onClick={(e) => e.target === ref.current && ref.current.close()}
            className="m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-white p-0 shadow-2xl outline-none backdrop:bg-black/60"
        >
            <div className="on-light p-5 sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                        <h2 id="enquiry-title" className="subsection-title text-fg">
                            Get a <span className="text-accent">free quote</span>
                        </h2>
                        <p className="mt-1 text-sm text-fg-muted">
                            Fill this in and WhatsApp opens with your details ready to send.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => ref.current.close()}
                        aria-label="Close"
                        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-surface-2 text-fg hover:bg-line transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <EnquiryForm source="enquiry-popup" />
            </div>
        </dialog>
    )
}

export default EnquiryModal
