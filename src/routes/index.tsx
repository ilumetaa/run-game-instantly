import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN — Voxel Demolition" },
      { name: "description", content: "Play SMASHDOWN, the original voxel demolition sandbox with destructible maps, vehicles, and a customizable arsenal." },
      { property: "og:title", content: "SMASHDOWN — Voxel Demolition" },
      { property: "og:description", content: "Smash, drive, and rebuild in the original SMASHDOWN voxel demolition sandbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      className="game-viewport"
      src="/game/index.html"
      title="SMASHDOWN voxel demolition game"
      allow="fullscreen; autoplay"
      allowFullScreen
    />
  );
}
