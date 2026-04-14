"use client";
import { usePathname } from "next/navigation";
import UranusScene from "./UranusScene";

export default function SceneLayer() {
  const pathname = usePathname();
  const showUranus = pathname === "/about";

  return (
    <div className="fixed inset-0 z-0">
      <UranusScene visible={showUranus} />
    </div>
  );
}
