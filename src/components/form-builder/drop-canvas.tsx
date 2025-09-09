"use client"

import React from 'react'
import { useDroppable } from '@dnd-kit/core'
import { cn } from '@/lib/utils'
import { FormElement } from '@/types/form-builder'
import { FormElementRenderer } from './form-element-renderer'

interface DropCanvasProps {
  elements: FormElement[]
  selectedElement: FormElement | null
  onSelectElement: (element: FormElement) => void
  onUpdateElement: (element: FormElement) => void
  onDeleteElement: (elementId: string) => void
}

export function DropCanvas({ 
  elements, 
  selectedElement, 
  onSelectElement,
  onUpdateElement,
  onDeleteElement
}: DropCanvasProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: 'form-canvas'
  })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "relative min-h-[600px] w-full border-2 border-dashed rounded-lg p-6 bg-background transition-colors",
        isOver && "border-primary bg-primary/5",
        !isOver && "border-muted-foreground/25"
      )}
    >
      {elements.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <div className="text-center space-y-2">
            <div className="text-lg font-medium">Arraste elementos aqui</div>
            <div className="text-sm">Comece arrastando elementos da sidebar para criar seu formulário</div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {elements.map((element) => (
            <div
              key={element.id}
              className={cn(
                "relative group cursor-pointer border-2 rounded-md p-2 transition-all",
                selectedElement?.id === element.id 
                  ? "border-primary bg-primary/5" 
                  : "border-transparent hover:border-muted-foreground/40"
              )}
              onClick={() => onSelectElement(element)}
            >
              <FormElementRenderer 
                element={element}
                isSelected={selectedElement?.id === element.id}
                onUpdate={onUpdateElement}
                onDelete={() => onDeleteElement(element.id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
