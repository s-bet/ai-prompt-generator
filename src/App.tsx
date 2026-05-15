import { useState } from "react"
import { PromptForm, type PromptData } from "@/components/feature/PromptForm"
import { PreviewPane } from "@/components/feature/PreviewPane"
import { ThemeToggle } from "@/components/feature/ThemeToggle"
import { Toaster } from "@/components/ui/toaster"
import { Sparkles } from "lucide-react"

const initialData: PromptData = {
  persona: "",
  task: "",
  context: "",
  format: "",
}

function App() {
  const [promptData, setPromptData] = useState<PromptData>(initialData)

  const handleClear = () => {
    setPromptData(initialData)
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 space-y-6">

        {/* Header */}
        <header className="flex items-center justify-between pb-4 border-b border-border">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                AI Prompt Generator
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Preencha as variáveis e gere prompts formatados instantaneamente.
            </p>
          </div>
          <ThemeToggle />
        </header>

        {/* Main Split-pane Layout */}
        <main className="grid md:grid-cols-2 gap-6" style={{ minHeight: "calc(100vh - 160px)" }}>
          <section className="h-full">
            <PromptForm
              data={promptData}
              onChange={setPromptData}
              onClear={handleClear}
            />
          </section>

          <section className="h-full">
            <PreviewPane data={promptData} />
          </section>
        </main>
      </div>

      <Toaster />
    </div>
  )
}

export default App
