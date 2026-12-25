import React, { useEffect, useState } from "react";
import {
  Rotate3D,
  Search,
  PackageCheck,
  ScanBarcode,
  ShoppingCart,
} from "lucide-react";
export function Parcel() {
  const [step, turn] = useState(0);
  return (
    <button
      className="parcel"
      aria-label="Rotate the 3D parcel"
      onClick={() => turn((n) => n + 1)}
    >
      <span className="lift">
        <span className="cube" style={{ "--turn": -90 * step + "deg" }}>
          {[ScanBarcode, Search, ShoppingCart, PackageCheck, null, null].map(
            (Icon, i) => (
              <span
                key={i}
                style={{
                  transform:
                    (i < 4
                      ? "rotateY(" + i * 90 + "deg)"
                      : "rotateX(" + (i === 4 ? 90 : -90) + "deg)") +
                    " translateZ(55px)",
                }}
              >
                {Icon && <Icon />}
              </span>
            ),
          )}
        </span>
      </span>
      <span className="hint">
        <Rotate3D /> Rotate parcel
      </span>
    </button>
  );
}
export function useDepth() {
  useEffect(() => {
    const root = document.documentElement;
    const frame = document.querySelector(".scene"),
      parcel = document.querySelector(".parcel");
    const targets = [
      ...document.querySelectorAll(
        ".project,.row,.block h2,.tags,footer,#Contact .block>div,#Experience .entry",
      ),
    ];
    let id = 0;
    function paint() {
      id = 0;
      const h = innerHeight,
        clamp = (n) => Math.max(-1, Math.min(1, n));
      const still = root.classList.contains("still");
      const level = (el) => {
        const r = el.getBoundingClientRect();
        return clamp((r.top + r.height / 2 - h * 0.5) / (h * 0.65));
      };
      const portrait = level(frame),
        box = level(parcel);
      const values = targets.map((el) => {
        const r = el.getBoundingClientRect();
        return clamp((r.top + r.height / 2 - h * 0.54) / (h * 0.52));
      });
      frame.style.setProperty(
        "--swivel",
        still ? "0deg" : portrait * 28 + "deg",
      );
      frame.style.setProperty("--drift", still ? "0px" : portrait * 40 + "px");
      parcel.style.setProperty("--spin", still ? "0deg" : box * 140 + "deg");
      targets.forEach((el, i) => {
        const v = still ? 0 : values[i];
        const n = Math.sign(v) * Math.max(0, Math.abs(v) - 0.24) ** 2;
        el.style.setProperty("--slope", n * 33 + "deg");
        el.style.setProperty("--away", -Math.abs(n) * 84 + "px");
      });
      root.style.setProperty(
        "--progress",
        scrollY / Math.max(1, root.scrollHeight - h),
      );
    }
    function draw() {
      if (!id) id = requestAnimationFrame(paint);
    }
    const watch = new MutationObserver(draw);
    watch.observe(root, { attributes: true, attributeFilter: ["class"] });
    draw();
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    function press(e) {
      if (root.classList.contains("still")) return;
      const target = e.target.closest("button,a,.row,.tags div");
      if (
        !target ||
        target.closest(".space,.parcel") ||
        target.matches(".motion,.theme")
      )
        return;
      target.animate(
        [
          { scale: "1" },
          { scale: ".93", offset: 0.27 },
          { scale: "1.035", offset: 0.72 },
          { scale: "1" },
        ],
        { duration: 380, easing: "ease-out" },
      );
    }
    document.addEventListener("click", press);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(id);
      removeEventListener("scroll", draw);
      removeEventListener("resize", draw);
      document.removeEventListener("click", press);
    };
  }, []);
}
export function lean(e) {
  if (
    e.pointerType === "touch" ||
    document.documentElement.classList.contains("still")
  )
    return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty(
    "--lean",
    ((e.clientX - r.left) / r.width - 0.5) * 24 + "deg",
  );
  e.currentTarget.style.setProperty(
    "--pitch",
    (0.5 - (e.clientY - r.top) / r.height) * 22 + "deg",
  );
}
export function reset(e) {
  for (const prop of ["--lean", "--pitch", "--x", "--y"])
    e.currentTarget.style.removeProperty(prop);
}
