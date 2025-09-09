"use client"

import React from 'react'
import { X } from 'lucide-react'
import { FormElement } from '@/types/form-builder'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface PropertiesPanelProps {
  element: FormElement
  onUpdate: (element: FormElement) => void
  onClose: () => void
}

export function PropertiesPanel({ element, onUpdate, onClose }: PropertiesPanelProps) {
  const [local, setLocal] = React.useState<FormElement>(element)

  React.useEffect(() => {
    setLocal(element)
  }, [element])

  const update = <K extends keyof FormElement>(key: K, value: FormElement[K]) => {
    const updated = { ...local, [key]: value }
    setLocal(updated)
    onUpdate(updated)
  }

  return (
    <div className="h-full p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Propriedades</h2>
        <Button size="icon" variant="ghost" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Separator />

      <div className="space-y-3">
        <div className="space-y-1">
          <Label>Label</Label>
          <Input
            value={local.label}
            onChange={(e) => update('label', e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <Label>Nome (name)</Label>
          <Input
            value={local.name}
            onChange={(e) => update('name', e.target.value)}
          />
        </div>

        {['input','textarea'].includes(local.type) && (
          <div className="space-y-1">
            <Label>Placeholder</Label>
            <Input
              value={local.placeholder || ''}
              onChange={(e) => update('placeholder', e.target.value)}
            />
          </div>
        )}

        {local.type === 'input' && (
          <div className="space-y-1">
            <Label>Tipo do input</Label>
            <select
              value={local.inputType || 'text'}
              onChange={(e) => update('inputType', e.target.value as any)}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs"
            >
              {['text','email','password','number','tel','url'].map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        )}

        {['select','radio'].includes(local.type) && (
          <div className="space-y-1">
            <Label>Opções (uma por linha)</Label>
            <Textarea
              value={(local.options || []).join('\n')}
              onChange={(e) => update('options', e.target.value.split('\n').filter(Boolean))}
              className="min-h-24"
            />
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            id="required"
            type="checkbox"
            checked={!!local.required}
            onChange={(e) => update('required', e.target.checked)}
          />
          <Label htmlFor="required">Obrigatório</Label>
        </div>
      </div>
    </div>
  )
}

