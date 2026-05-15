import { useState } from "react"
import { PromptForm, type PromptData } from "@/components/feature/PromptForm"
import { PreviewPane } from "@/components/feature/PreviewPane"
import { Toaster } from "@/components/ui/toaster"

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
    <div className="min-h-screen bg-background text-foreground font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="space-y-1 pb-4 border-b">
          <h1 className="text-3xl font-bold tracking-tight">AI Prompt Generator</h1>
          <p className="text-muted-foreground">Preencha as variáveis e gere prompts formatados instantaneamente.</p>
        </header>

        <main className="grid md:grid-cols-2 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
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
