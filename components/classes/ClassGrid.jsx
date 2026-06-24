import EmptyState from "@/components/ui/EmptyState";
import ClassCard from "./ClassCard";

export default function ClassGrid({
  classes,
  view,
}) {
  if (!classes.length) {
    return (
      <EmptyState
        title="No Classes Found"
        description="Try changing your search or filters."
      />
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid md:grid-cols-2 xl:grid-cols-3 gap-8"
          : "space-y-8"
      }
    >
      {classes.map((item) => (
        <ClassCard
          key={item.id}
          item={item}
          view={view}
        />
      ))}
    </div>
  );
}