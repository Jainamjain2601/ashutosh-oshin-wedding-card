import { useRef, useState } from "react";

const previews = [
  { size: "desktop", title: "Desktop", asset: "desktop" },
  { size: "phone", title: "Phone", asset: "mobile" },
];

function ToranPreview({ preview, family }) {
  return (
    <span className="j-toran-preview" data-size={preview.size}>
      <img className="j-toran-terrain" src="/a/hero/mountains-v2.webp" alt="" />
      <img className="j-toran-temple" src={`/a/hero/temple-v2-${preview.asset}.webp`} alt="" />
      <span className="j-toran-family deva" lang="hi">{family}</span>
      <img className="j-toran-trial-art" src={`/a/hero/floral-corners-v2-${preview.asset}.webp`} alt="" />
    </span>
  );
}

export default function ToranTrials({ family }) {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);

  return (
    <section className="j-toran-trials" lang="en" aria-labelledby="toran-title">
      <header>
        <h1 id="toran-title">Jain corner frame</h1>
        <p>Ivory lotus carvings, fine gold trim, and white flowers in the existing corner shape.</p>
      </header>
      <div className="j-toran-grid">
        {previews.map(preview => (
          <button type="button" className="j-toran-option" key={preview.size}
            aria-haspopup="dialog" onClick={() => {
              setActive(preview);
              dialog.current.showModal();
            }}>
            <ToranPreview preview={preview} family={family} />
            <span className="j-toran-option-copy">
              <strong>{preview.title}</strong>
            </span>
          </button>
        ))}
      </div>
      <dialog className="j-toran-dialog" ref={dialog}
        aria-labelledby="toran-dialog-title" onClose={() => setActive(null)}>
        {active && <>
          <header>
            <h2 id="toran-dialog-title">{active.title}</h2>
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </header>
          <ToranPreview preview={active} family={family} />
        </>}
      </dialog>
    </section>
  );
}
