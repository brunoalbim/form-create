"use client"

import React, { useState } from 'react'
import { X, Settings, Palette, Globe } from 'lucide-react'
import { FormConfig } from '@/types/form-builder'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface FormSettingsPanelProps {
  config: FormConfig
  onUpdate: (config: FormConfig) => void
  isOpen: boolean
  onClose: () => void
}

export function FormSettingsPanel({ config, onUpdate, isOpen, onClose }: FormSettingsPanelProps) {
  const [local, setLocal] = useState<FormConfig>(config)

  React.useEffect(() => {
    setLocal(config)
  }, [config])

  const update = <K extends keyof FormConfig>(key: K, value: FormConfig[K]) => {
    const updated = { ...local, [key]: value }
    setLocal(updated)
    onUpdate(updated)
  }

  const updateStyles = (styleUpdate: Partial<FormConfig['styles']>) => {
    const newStyles = { ...local.styles, ...styleUpdate }
    update('styles', newStyles)
  }

  const updateSubmitButton = (buttonUpdate: Partial<FormConfig['submitButton']>) => {
    const newButton = { ...local.submitButton, ...buttonUpdate }
    update('submitButton', newButton)
  }

  const updateSettings = (settingsUpdate: Partial<FormConfig['settings']>) => {
    const newSettings = { ...local.settings, ...settingsUpdate }
    update('settings', newSettings)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl max-h-[90vh] bg-background rounded-lg shadow-lg flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Configurações do Formulário</h2>
          </div>
          <Button onClick={onClose} size="icon" variant="ghost">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto space-y-6">
          {/* Informações Básicas */}
          <section className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Informações Básicas
            </h3>
            
            <div className="space-y-3">
              <div>
                <Label>Título do Formulário</Label>
                <Input
                  value={local.title}
                  onChange={(e) => update('title', e.target.value)}
                  placeholder="Nome do seu formulário"
                />
              </div>
              
              <div>
                <Label>Descrição (opcional)</Label>
                <Textarea
                  value={local.description || ''}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="Breve descrição do formulário"
                  className="min-h-16"
                />
              </div>
              
              <div>
                <Label>URL do Webhook (opcional)</Label>
                <Input
                  value={local.webhookUrl || ''}
                  onChange={(e) => update('webhookUrl', e.target.value)}
                  placeholder="https://seu-site.com/webhook"
                  type="url"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Os dados do formulário serão enviados para esta URL quando submetidos
                </p>
              </div>
            </div>
          </section>

          <Separator />

          {/* Configurações do Botão de Envio */}
          <section className="space-y-4">
            <h3 className="text-lg font-medium">Botão de Envio</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <Label>Texto do Botão</Label>
                <Input
                  value={local.submitButton?.text || ''}
                  onChange={(e) => updateSubmitButton({ text: e.target.value })}
                  placeholder="Enviar"
                />
              </div>
              
              <div>
                <Label>Cor de Fundo</Label>
                <Input
                  type="color"
                  value={local.submitButton?.backgroundColor || '#3b82f6'}
                  onChange={(e) => updateSubmitButton({ backgroundColor: e.target.value })}
                />
              </div>
              
              <div>
                <Label>Cor do Texto</Label>
                <Input
                  type="color"
                  value={local.submitButton?.color || '#ffffff'}
                  onChange={(e) => updateSubmitButton({ color: e.target.value })}
                />
              </div>
            </div>
          </section>

          <Separator />

          {/* Estilos do Formulário */}
          <section className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Palette className="h-4 w-4" />
              Aparência
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Largura Máxima</Label>
                <Input
                  value={local.styles?.maxWidth || ''}
                  onChange={(e) => updateStyles({ maxWidth: e.target.value })}
                  placeholder="600px"
                />
              </div>
              
              <div>
                <Label>Espaçamento Interno</Label>
                <Input
                  value={local.styles?.padding || ''}
                  onChange={(e) => updateStyles({ padding: e.target.value })}
                  placeholder="20px"
                />
              </div>
              
              <div>
                <Label>Cor de Fundo</Label>
                <Input
                  type="color"
                  value={local.styles?.backgroundColor || '#ffffff'}
                  onChange={(e) => updateStyles({ backgroundColor: e.target.value })}
                />
              </div>
              
              <div>
                <Label>Borda Arredondada</Label>
                <Input
                  value={local.styles?.borderRadius || ''}
                  onChange={(e) => updateStyles({ borderRadius: e.target.value })}
                  placeholder="8px"
                />
              </div>
            </div>
            
            <div>
              <Label>Fonte</Label>
              <select
                value={local.styles?.fontFamily || ''}
                onChange={(e) => updateStyles({ fontFamily: e.target.value })}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
              >
                <option value="">Padrão do Sistema</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="'Courier New', monospace">Courier New</option>
                <option value="Helvetica, sans-serif">Helvetica</option>
                <option value="Verdana, sans-serif">Verdana</option>
              </select>
            </div>
          </section>

          <Separator />

          {/* Configurações Técnicas */}
          <section className="space-y-4">
            <h3 className="text-lg font-medium">Configurações de Exportação</h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="includeCSS"
                  checked={local.settings?.includeCSS ?? true}
                  onChange={(e) => updateSettings({ includeCSS: e.target.checked })}
                />
                <Label htmlFor="includeCSS">Incluir arquivo CSS</Label>
              </div>
              
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="includeJS"
                  checked={local.settings?.includeJS ?? true}
                  onChange={(e) => updateSettings({ includeJS: e.target.checked })}
                />
                <Label htmlFor="includeJS">Incluir arquivo JavaScript</Label>
              </div>
              
              <div>
                <Label>Método HTTP</Label>
                <select
                  value={local.settings?.method || 'POST'}
                  onChange={(e) => updateSettings({ method: e.target.value as 'GET' | 'POST' })}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
                >
                  <option value="POST">POST</option>
                  <option value="GET">GET</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={onClose}>
              Salvar Configurações
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
