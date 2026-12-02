import { Studio } from "sanity";
import config from "../sanity.config";

export default function StudioPage() {
  return (
    <div style={{ width: "100%", height: "100dvh", minHeight: "100vh", overflow: "hidden" }}>
      <Studio config={config} />
    </div>
  );
}
