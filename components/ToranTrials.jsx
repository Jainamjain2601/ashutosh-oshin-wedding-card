import { useRef, useState } from "react";

const previews = [
  { size: "desktop", title: "Desktop", asset: "desktop" },
  { size: "phone", title: "Phone", asset: "mobile" },
];
const toranSizes = [
  { size: "small", title: "Small" },
  { size: "medium", title: "Medium" },
  { size: "large", title: "Large" },
];

function ToranPreview({ preview, family, toranSize }) {
  return (
    <span className="j-toran-preview" data-size={preview.size} data-toran-size={toranSize}>
      <img className="j-toran-terrain" src="/a/hero/mountains-v2.webp" alt="" />
      <img className="j-toran-temple" src={`/a/hero/temple-v2-${preview.asset}.webp`} alt="" />
      <span className="j-toran-family deva" lang="hi">{family}</span>
      <img className="j-toran-trial-art" src="/a/hero/corner-elephant-toran-marble-preview.png" alt="" />
    </span>
  );
}

export default function ToranTrials({ family }) {
  const [preview, setPreview] = useState(previews[0]);
  const [toranSize, setToranSize] = useState("medium");
  const dialog = useRef(null);

  return (
    <section className="j-toran-trials" lang="en" aria-labelledby="toran-title">
      <header>
        <h1 id="toran-title">Elephant toran preview</h1>
        <p>Mirrored ivory marble elephant brackets with a clear center for the family name.</p>
        <div className="j-toran-sizes" role="group" aria-label="Preview device">
          {previews.map(option => (
            <button key={option.size} type="button" aria-pressed={preview.size === option.size}
              onClick={() => setPreview(option)}>
              {option.title}
            </button>
          ))}
        </div>
        <div className="j-toran-sizes" role="group" aria-label="Toran size">
          {toranSizes.map(option => (
            <button key={option.size} type="button" aria-pressed={toranSize === option.size}
              onClick={() => setToranSize(option.size)}>
              {option.title}
            </button>
          ))}
        </div>
      </header>
      <div className="j-toran-grid">
        <button type="button" className="j-toran-option" data-size={preview.size}
          aria-haspopup="dialog" aria-label={`Enlarge the ${preview.title.toLowerCase()} marble corner preview`}
          onClick={() => dialog.current.showModal()}>
          <ToranPreview preview={preview} family={family} toranSize={toranSize} />
        </button>
      </div>
      <dialog className="j-toran-dialog" ref={dialog} aria-labelledby="toran-dialog-title">
        <header>
          <h2 id="toran-dialog-title">{preview.title} preview</h2>
          <button type="button" onClick={() => dialog.current.close()}>Close</button>
        </header>
        <ToranPreview preview={preview} family={family} toranSize={toranSize} />
      </dialog>
    </section>
  );
}
