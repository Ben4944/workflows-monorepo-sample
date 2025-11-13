import { testWorkflow } from "@/workflows/test";
import { Workflow } from "lucide-react";
import { start } from "workflow/api";

export default function Home() {
  async function handleSubmit() {
    "use server";
    await start(testWorkflow);
  }

  return (
    <main className="p-8">
      <div className="flex items-center justify-center gap-2">
        <h1 className="text-2xl font-bold text-center">Workflows Monorepo Sample</h1>
        <div className="flex items-center justify-center">
          <Workflow />
        </div>
      </div>
    </main>
  );
}
