import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

export interface PromptData {
  persona: string
  task: string
  context: string
  format: string
}

interface PromptFormProps {
  data: PromptData
  onChange: (data: PromptData) => void
  onClear: () => void
}

export const PromptForm = ({ data, onChange, onClear }: PromptFormProps) => {
  const handleChange = (field: keyof PromptData, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="flex flex-col gap-6 p-6 bg-card rounded-xl border shadow-sm h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Variáveis do Prompt</h2>
        <Button variant="outline" size="sm" onClick={onClear} className="text-muted-foreground hover:text-destructive">
          <Trash2 className="w-4 h-4 mr-2" />
          Limpar
        </Button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="persona">Persona (Atue como...)</Label>
          <Input 
            id="persona" 
            placeholder="Ex: Engenheiro de Software Sênior" 
            value={data.persona}
            onChange={(e) => handleChange('persona', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="task">Tarefa Principal</Label>
          <Input 
            id="task" 
            placeholder="Ex: Escreva um script em Python para..." 
            value={data.task}
            onChange={(e) => handleChange('task', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="context">Contexto / Regras</Label>
          <Textarea 
            id="context" 
            placeholder="Ex: O sistema legado não suporta async/await..." 
            className="min-h-[120px]"
            value={data.context}
            onChange={(e) => handleChange('context', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="format">Formato de Saída</Label>
          <Input 
            id="format" 
            placeholder="Ex: Tabela Markdown com 3 colunas" 
            value={data.format}
            onChange={(e) => handleChange('format', e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
