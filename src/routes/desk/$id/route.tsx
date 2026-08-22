import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { DeskNotFound } from "@/components/not-found";
import { getDesk } from "@/kept/atlas";
import { DeskProvider } from "@/kept/desk-context";
import { kitFor } from "@/kept/kits";
import { useLocale } from "@/kept/locale";

export const Route = createFileRoute("/desk/$id")({
  component: DeskLayout,
  notFoundComponent: () => <DeskNotFound />,
});

function DeskLayout() {
  const { id } = Route.useParams();
  const { loc } = useLocale();
  const desk = getDesk(id);
  if (!desk) return <DeskNotFound id={id} />;
  const kit = kitFor(desk.id);
  if (!kit) return <DeskNotFound id={id} />;
  return (
    <DeskProvider value={{ desk, kit }}>
      <Masthead desk={desk} />
      <Outlet />
      <Footer loc={loc} />
    </DeskProvider>
  );
}