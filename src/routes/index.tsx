import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PetuStore } from "@/components/petu-store";

const homeSearchSchema = z.object({
  gallery: z.string().default("all").catch("all"),
});

export const Route = createFileRoute("/")({
  validateSearch: homeSearchSchema,
  head: () => ({
    meta: [
      { title: "Cakes by Petu | Handcrafted Cakes & Cupcakes" },
      {
        name: "description",
        content:
          "Explore Cakes by Petu creations and design a custom cake or cupcake order for your celebration.",
      },
      { property: "og:title", content: "Cakes by Petu | Handcrafted Cakes & Cupcakes" },
      {
        property: "og:description",
        content:
          "Explore Cakes by Petu creations and design a custom cake or cupcake order for your celebration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { gallery } = Route.useSearch();
  const navigate = Route.useNavigate();
  const safeGallery = ["all", "birthdays", "weddings", "cupcakes", "custom"].includes(gallery)
    ? gallery
    : "all";

  return (
    <PetuStore
      galleryFilter={safeGallery}
      onGalleryFilterChange={(value) =>
        navigate({ search: (previous) => ({ ...previous, gallery: value }) })
      }
    />
  );
}
