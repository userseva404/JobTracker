import { ApplicationsList } from "@/components/layout/ApplicationsList";
import { ApplicationsToolbar } from "@/components/layout/ApplicationsToolbar";

export default function Home() {
  return (
    <div>
      Home Page
      <ApplicationsToolbar />
      <ApplicationsList />
    </div>
  );
}
