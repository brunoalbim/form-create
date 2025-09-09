"use client"

import React from 'react'
import { FormConfig, FormElement } from '@/types/form-builder'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

interface FormPreviewProps {
  config: FormConfig
}

export function FormPreview({ config }: FormPreviewProps) {
  const renderElement = (element: FormElement) => {
    switch (element.type) {
      case 'input':
        return (
          <div key={element.id} className="space-y-2">
            {element.label && (
              <Label htmlFor={element.name}>
                {element.label}
                {element.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
            )}
            <Input
              id={element.name}
              name={element.name}
              type={element.inputType || 'text'}
              placeholder={element.placeholder}
              required={element.required}
            />
          </div>
        )
      
      case 'textarea':
        return (
          <div key={element.id} className="space-y-2">
            {element.label && (
              <Label htmlFor={element.name}>
                {element.label}
                {element.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
            )}
            <Textarea
              id={element.name}
              name={element.name}
              placeholder={element.placeholder}
              required={element.required}
            />
          </div>
        )
      
      case 'select':
        return (
          <div key={element.id} className="space-y-2">
            {element.label && (
              <Label htmlFor={element.name}>
                {element.label}
                {element.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
            )}
            <select
              id={element.name}
              name={element.name}
              required={element.required}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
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
          <div key={element.id} className="flex items-center space-x-2">
            <input
              type="checkbox"
              id={element.name}
              name={element.name}
              value="1"
              required={element.required}
              className="h-4 w-4 rounded border border-input accent-primary"
            />
            {element.label && (
              <Label htmlFor={element.name}>
                {element.label}
                {element.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
            )}
          </div>
        )
      
      case 'radio':
        return (
          <div key={element.id} className="space-y-3">
            {element.label && (
              <fieldset>
                <legend className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {element.label}
                  {element.required && <span className="text-red-500 ml-1">*</span>}
                </legend>
                <div className="space-y-2 mt-2">
                  {element.options?.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id={`${element.name}_${index}`}
                        name={element.name}
                        value={option}
                        required={element.required}
                        className="h-4 w-4 accent-primary"
                      />
                      <Label htmlFor={`${element.name}_${index}`}>
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </fieldset>
            )}
          </div>
        )
      
      case 'button':
        return (
          <Button
            key={element.id}
            type={element.buttonType || 'button'}
            variant="secondary"
          >
            {element.label}
          </Button>
        )
      
      case 'label':
        return (
          <div key={element.id} className="text-base font-medium">
            {element.label}
          </div>
        )
      
      default:
        return null
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Preview mode - formulário não será enviado')
  }

  return (
    <div 
      className="max-w-2xl mx-auto p-6 bg-background rounded-lg border shadow-sm"
      style={{
        maxWidth: config.styles?.maxWidth || '600px',
        backgroundColor: config.styles?.backgroundColor,
        padding: config.styles?.padding || '24px',
        borderRadius: config.styles?.borderRadius || '8px',
        fontFamily: config.styles?.fontFamily
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold">{config.title}</h2>
          {config.description && (
            <p className="text-muted-foreground">{config.description}</p>
          )}
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {config.elements.map(element => renderElement(element))}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-auto"
          style={{
            backgroundColor: config.submitButton?.backgroundColor,
            color: config.submitButton?.color
          }}
        >
          {config.submitButton?.text || 'Enviar'}
        </Button>

        {/* Webhook Info */}
        {config.webhookUrl && (
          <div className="mt-4 p-3 bg-muted rounded-md text-sm">
            <p className="font-medium">Webhook configurado:</p>
            <code className="text-xs">{config.webhookUrl}</code>
          </div>
        )}
      </form>
    </div>
  )
}
