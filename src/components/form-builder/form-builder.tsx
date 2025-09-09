"use client"

import React, { useState, useCallback } from 'react'
import { DndContext, DragEndEvent, DragOverlay } from '@dnd-kit/core'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { FormElement, FormConfig, DragItem } from '@/types/form-builder'
import { DraggableItem } from './draggable-item'
import { DropCanvas } from './drop-canvas'
import { PropertiesPanel } from './properties-panel'
import { CodeExportModal } from './code-export-modal'
import { FormPreview } from './form-preview'
import { FormSettingsPanel } from './form-settings-panel'
import { 
  Download,
  Upload,
  Eye,
  Code,
  Settings,
  Trash2
} from 'lucide-react'

const AVAILABLE_ELEMENTS: DragItem[] = [
  { type: 'input', label: 'Campo de Texto', icon: 'Type' },
  { type: 'textarea', label: 'Área de Texto', icon: 'AlignLeft' },
  { type: 'select', label: 'Lista Suspensa', icon: 'ChevronDown' },
  { type: 'checkbox', label: 'Checkbox', icon: 'CheckSquare' },
  { type: 'radio', label: 'Radio Button', icon: 'Circle' },
  { type: 'button', label: 'Botão', icon: 'MousePointer' },
  { type: 'label', label: 'Label', icon: 'Tag' }
]

export function FormBuilder() {
  const [config, setConfig] = useState<FormConfig>({
    id: `form_${Date.now()}`,
    title: 'Meu Formulário',
    description: 'Descrição do formulário',
    elements: [],
    webhookUrl: '',
    settings: {
      includeCSS: true,
      includeJS: true,
      method: 'POST'
    },
    submitButton: {
      text: 'Enviar'
    }
  })

  const [selectedElement, setSelectedElement] = useState<FormElement | null>(null)
  const [previewMode, setPreviewMode] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [showCodeModal, setShowCodeModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [elementCounter, setElementCounter] = useState(0)

  const generateElementId = () => {
    const id = `element_${Date.now()}_${elementCounter}`
    setElementCounter(prev => prev + 1)
    return id
  }

  const createFormElement = useCallback((type: FormElement['type'], position: { x: number, y: number }): FormElement => {
    const baseElement = {
      id: generateElementId(),
      type,
      name: `${type}_${Date.now()}`,
      position,
      required: false
    }

    switch (type) {
      case 'input':
        return {
          ...baseElement,
          label: 'Campo de Texto',
          placeholder: 'Digite aqui...',
          inputType: 'text'
        }
      case 'textarea':
        return {
          ...baseElement,
          label: 'Área de Texto',
          placeholder: 'Digite sua mensagem...'
        }
      case 'select':
        return {
          ...baseElement,
          label: 'Selecione uma opção',
          options: ['Opção 1', 'Opção 2', 'Opção 3']
        }
      case 'checkbox':
        return {
          ...baseElement,
          label: 'Marque esta opção'
        }
      case 'radio':
        return {
          ...baseElement,
          label: 'Escolha uma opção',
          options: ['Opção A', 'Opção B', 'Opção C']
        }
      case 'button':
        return {
          ...baseElement,
          label: 'Clique aqui',
          buttonType: 'button'
        }
      case 'label':
        return {
          ...baseElement,
          label: 'Texto do label'
        }
      default:
        return baseElement as FormElement
    }
  }, [])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (over && over.id === 'form-canvas') {
      const elementType = active.data.current?.type as FormElement['type']
      if (elementType) {
        const newElement = createFormElement(elementType, { x: 0, y: config.elements.length * 80 })
        setConfig(prev => ({
          ...prev,
          elements: [...prev.elements, newElement]
        }))
      }
    }
  }, [config.elements.length, createFormElement])

  const handleSelectElement = useCallback((element: FormElement) => {
    setSelectedElement(element)
  }, [])

  const handleUpdateElement = useCallback((updatedElement: FormElement) => {
    setConfig(prev => ({
      ...prev,
      elements: prev.elements.map(el => 
        el.id === updatedElement.id ? updatedElement : el
      )
    }))
    setSelectedElement(updatedElement)
  }, [])

  const handleDeleteElement = useCallback((elementId: string) => {
    setConfig(prev => ({
      ...prev,
      elements: prev.elements.filter(el => el.id !== elementId)
    }))
    if (selectedElement?.id === elementId) {
      setSelectedElement(null)
    }
  }, [selectedElement])

  const handleUpdateConfig = useCallback((updatedConfig: FormConfig) => {
    setConfig(updatedConfig)
  }, [])

  const handleExportJSON = useCallback(() => {
    const dataStr = JSON.stringify(config, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${config.title.replace(/\s+/g, '_')}_config.json`
    link.click()
    URL.revokeObjectURL(url)
  }, [config])

  const handleImportJSON = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedConfig = JSON.parse(e.target?.result as string)
          setConfig(importedConfig)
          setSelectedElement(null)
        } catch (error) {
          alert('Erro ao importar arquivo JSON')
        }
      }
      reader.readAsText(file)
    }
  }, [])

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex h-screen bg-background">
        {/* Sidebar - Elementos */}
        <div className="w-80 border-r bg-card">
          <Card className="h-full rounded-none border-0">
            <CardHeader>
              <CardTitle className="text-lg">Elementos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {AVAILABLE_ELEMENTS.map((item) => (
                <DraggableItem key={item.type} item={item} />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Canvas Principal */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="border-b bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold">{config.title}</h1>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowSettingsModal(true)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => document.getElementById('json-import')?.click()}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Importar JSON
                </Button>
                <input
                  id="json-import"
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={handleImportJSON}
                />
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExportJSON}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Exportar JSON
                </Button>
                
                <Separator orientation="vertical" className="h-6" />
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreviewMode(!previewMode)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  {previewMode ? 'Editar' : 'Preview'}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCodeModal(true)}
                >
                  <Code className="h-4 w-4 mr-2" />
                  Gerar Código
                </Button>
              </div>
            </div>
          </div>

          {/* Canvas de Construção */}
          <div className="flex-1 p-6 overflow-auto">
            {previewMode ? (
              <FormPreview config={config} />
            ) : (
              <DropCanvas
                elements={config.elements}
                selectedElement={selectedElement}
                onSelectElement={handleSelectElement}
                onUpdateElement={handleUpdateElement}
                onDeleteElement={handleDeleteElement}
              />
            )}
          </div>
        </div>

        {/* Sidebar - Propriedades */}
        {selectedElement && (
          <div className="w-80 border-l bg-card">
            <PropertiesPanel
              element={selectedElement}
              onUpdate={handleUpdateElement}
              onClose={() => setSelectedElement(null)}
            />
          </div>
        )}
      </div>

      <DragOverlay>
        {activeId ? (
          <div className="bg-card border rounded-md p-2 shadow-lg">
            {AVAILABLE_ELEMENTS.find(item => `draggable-${item.type}` === activeId)?.label}
          </div>
        ) : null}
      </DragOverlay>
      
      <CodeExportModal
        config={config}
        isOpen={showCodeModal}
        onClose={() => setShowCodeModal(false)}
      />
      
      <FormSettingsPanel
        config={config}
        onUpdate={handleUpdateConfig}
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />
    </DndContext>
  )
}
