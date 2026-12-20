"use client";
import React, { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils } from "three";

// Elements that keep their normal behaviour when dragging on the whole window.
const IGNORE_SELECTOR =
  "a, button, input, textarea, select, label, p, h1, h2, h3, h4, h5, h6, li, span, img, svg, [data-no-rotate]";

const MAX_TILT = 0.35; // radians, vertical drag tilt (springs back to 0)
const DRAG_SPEED = 0.008; // radians per pixel
const FRICTION = 4; // inertia decay (higher = stops sooner)

/**
 * Drag to rotate children; their own auto-rotation keeps running (the drag is an
 * offset on an outer group). surface="canvas" drags on the canvas, "window" on
 * any empty part of the page (for canvases sitting behind page content).
 */
export default function Rotatable({ children, surface = "canvas" }) {
  const groupRef = useRef();
  const gl = useThree((s) => s.gl);
  const drag = useRef({
    active: false,
    id: null,
    x: 0,
    y: 0,
    t: 0,
    velY: 0,
    tilt: 0,
  });

  useEffect(() => {
    const canvas = gl.domElement;
    const target = surface === "window" ? window : canvas;
    const d = drag.current;

    const onDown = (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (surface === "window" && e.target.closest?.(IGNORE_SELECTOR)) return;
      d.active = true;
      d.id = e.pointerId;
      d.x = e.clientX;
      d.y = e.clientY;
      d.t = e.timeStamp;
      d.velY = 0;
      if (surface === "canvas") {
        canvas.setPointerCapture?.(e.pointerId);
        canvas.style.cursor = "grabbing";
      } else {
        document.body.style.userSelect = "none";
      }
    };

    const onMove = (e) => {
      if (!d.active || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      const dt = Math.max((e.timeStamp - d.t) / 1000, 1 / 240);
      d.x = e.clientX;
      d.y = e.clientY;
      d.t = e.timeStamp;
      const g = groupRef.current;
      if (!g) return;
      g.rotation.y += dx * DRAG_SPEED;
      // rad/sec, capped
      d.velY = MathUtils.clamp((dx * DRAG_SPEED) / dt, -12, 12);
      d.tilt = MathUtils.clamp(d.tilt + dy * DRAG_SPEED, -MAX_TILT, MAX_TILT);
    };

    const onUp = (e) => {
      if (!d.active || (e && e.pointerId !== d.id)) return;
      d.active = false;
      // paused before release: no fling
      if (e && e.timeStamp - d.t > 80) d.velY = 0;
      if (surface === "canvas") {
        canvas.releasePointerCapture?.(d.id);
        canvas.style.cursor = "grab";
      } else {
        document.body.style.userSelect = "";
      }
    };

    if (surface === "canvas") canvas.style.cursor = "grab";
    // Horizontal swipes rotate; vertical swipes and pinch still scroll/zoom.
    const touchEl = surface === "window" ? document.body : canvas;
    const prevTouchAction = touchEl.style.touchAction;
    touchEl.style.touchAction = "pan-y pinch-zoom";
    target.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      target.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.body.style.userSelect = "";
      canvas.style.cursor = "";
      touchEl.style.touchAction = prevTouchAction;
    };
  }, [gl, surface]);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const d = drag.current;
    if (!d.active) {
      // Inertia after release; tilt eases back to neutral.
      if (Math.abs(d.velY) > 0.001) {
        g.rotation.y += d.velY * delta;
        d.velY *= Math.exp(-FRICTION * delta);
      }
      d.tilt = MathUtils.damp(d.tilt, 0, 3, delta);
    }
    g.rotation.x = d.tilt;
  });

  return <group ref={groupRef}>{children}</group>;
}
