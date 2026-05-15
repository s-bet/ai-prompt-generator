import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Copy, Check } from "lucide-react"
import type { PromptData } from "./PromptForm"

interface PreviewPaneProps {
  data: PromptData
}

export const PreviewPane = ({ data }: PreviewPaneProps) => {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const isEmtpy = !data.persona && !data.task && !data.context && !data.format

  const generatedPrompt = `Atue como: ${data.persona || "[Insira a Persona]"}

Tarefa: ${data.task || "[Insira a Tarefa]"}

Contexto:
${data.context || "[Insira o Contexto]"}

Formato de Saída:
${data.format || "[Insira o Formato]"}`

  const handleCopy = async () => {
    if (isEmtpy) return
    
    try {
      await navigator.clipboard.writeText(generatedPrompt)
      setCopied(true)
      toast({
        title: "Prompt copiado!",
        description: "O texto foi salvo na área de transferência.",
        duration: 2000,
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Erro ao copiar",
        description: "Não foi possível copiar o texto.",
      })
    }
  }

  return (
    <div className="flex flex-col h-full bg-muted/40 rounded-xl border overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-muted/50">
        <h2 className="text-lg font-semibold text-foreground">Preview</h2>
        <Button 
          onClick={handleCopy} 
          disabled={isEmtpy}
          className="transition-all"
        >
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? "Copiado!" : "Copiar"}
        </Button>
      </div>
      
      <div className="p-6 flex-1 overflow-auto">
        {isEmtpy ? (
          <div className="h-full flex items-center justify-center text-muted-foreground text-center italic">
            Preencha as variáveis ao lado para gerar o prompt...
          </div>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground bg-background/50 p-4 rounded-lg border">
            {generatedPrompt}
          </pre>
        )}
      </div>
    </div>
  )
}
