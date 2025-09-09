"use client"

import React from 'react'
import { FormElement } from '@/types/form-builder'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Trash2, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormElementRendererProps {
  element: FormElement
  isSelected: boolean
  onUpdate: (element: FormElement) => void
  onDelete: () => void
}

export function FormElementRenderer({ 
  element, 
  isSelected, 
  onUpdate, 
  onDelete 
}: FormElementRendererProps) {

  const renderElement = () => {
    switch (element.type) {
      case 'input':
        return (
          <div className="space-y-2">
            {element.label && <Label>{element.label}</Label>}
            <Input
              type={element.inputType || 'text'}
              placeholder={element.placeholder}
              required={element.required}
              disabled
              className="pointer-events-none"
            />
          </div>
        )
      
      case 'textarea':
        return (
          <div className="space-y-2">
            {element.label && <Label>{element.label}</Label>}
            <Textarea
              placeholder={element.placeholder}
              required={element.required}
              disabled
              className="pointer-events-none resize-none"
            />
          </div>
        )
      
      case 'select':
        return (
          <div className="space-y-2">
            {element.label && <Label>{element.label}</Label>}
            <select
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              required={element.required}
              disabled
            >
              <option value="">Selecione uma opção</option>
              {element.options?.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        )
      
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border border-input"
              required={element.required}
              disabled
            />
            {element.label && <Label>{element.label}</Label>}
          </div>
        )
      
      case 'radio':
        return (
          <div className="space-y-2">
            {element.label && <Label className="block">{element.label}</Label>}
            <div className="space-y-2">
              {element.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={element.name}
                    value={option}
                    className="h-4 w-4"
                    required={element.required}
                    disabled
                  />
                  <Label>{option}</Label>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'button':
        return (
          <Button
            type={element.buttonType || 'button'}
            disabled
            className="pointer-events-none"
          >
            {element.label}
          </Button>
        )
      
      case 'label':
        return (
          <Label className="block text-base">
            {element.label}
          </Label>
        )
      
      default:
        return <div>Elemento não suportado</div>
    }
  }

  return (
    <div className="relative">
      {renderElement()}
      
      {isSelected && (
        <div className="absolute -top-2 -right-2 flex gap-1">
          <Button
            size="icon"
            variant="secondary"
            className="h-6 w-6 rounded-full"
            onClick={(e) => {
              e.stopPropagation()
              // TODO: Abrir painel de propriedades
            }}
          >
            <Settings className="h-3 w-3" />
          </Button>
          <Button
            size="icon"
            variant="destructive"
            className="h-6 w-6 rounded-full"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  )
}
