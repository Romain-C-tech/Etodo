import "../css/Overlay.css";

// Overlay component
export function Overlay ({isOpen,onClose,children}) {
    return (
        <>
            {isOpen ? (
                <>                
                    <div className="overlay_background" onClick={onClose} />
                    <div className="overlay_container">
                        {children}
                    </div>
                </>
            ) : null}
        </>
    )
}
