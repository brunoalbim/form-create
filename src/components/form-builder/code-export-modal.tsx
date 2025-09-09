"use client"

import React, { useState } from 'react'
import { X, Copy, Download, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { FormConfig } from '@/types/form-builder'
import { generateCode } from '@/lib/code-generators'

interface CodeExportModalProps {
  config: FormConfig
  isOpen: boolean
  onClose: () => void
}

export function CodeExportModal({ config, isOpen, onClose }: CodeExportModalProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html')
  const [copied, setCopied] = useState<string | null>(null)
  
  if (!isOpen) return null

  const code = generateCode(config)

  const handleCopy = async (content: string, type: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleDownloadAll = () => {
    // Download HTML
    handleDownload(code.html, `${config.title.replace(/\s+/g, '_')}.html`)
    
    // Download CSS if enabled
    if (config.settings?.includeCSS) {
      handleDownload(code.css, 'form-styles.css')
    }
    
    // Download JS if enabled and has webhook
    if (config.settings?.includeJS && config.webhookUrl) {
      handleDownload(code.js, 'form-handler.js')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-4xl max-h-[90vh] bg-background rounded-lg shadow-lg flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Exportar Código</h2>
          <div className="flex items-center gap-2">
            <Button onClick={handleDownloadAll} size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Baixar Todos
            </Button>
            <Button onClick={onClose} size="icon" variant="ghost">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`px-4 py-2 font-medium text-sm transition-colors ${
              activeTab === 'html'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('html')}
          >
            HTML
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm transition-colors ${
              activeTab === 'css'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('css')}
          >
            CSS
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm transition-colors ${
              activeTab === 'js'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab('js')}
          >
            JavaScript
            {!config.webhookUrl && (
              <span className="ml-1 text-xs text-muted-foreground">(opcional)</span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-hidden">
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="font-medium">
                  {activeTab === 'html' && 'HTML - Estrutura do Formulário'}
                  {activeTab === 'css' && 'CSS - Estilos (com tag <style>)'}
                  {activeTab === 'js' && 'JavaScript - Script (com tag <script>)'}
                </h3>
                {activeTab === 'js' && !config.webhookUrl && (
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    Configure uma URL de webhook para ativar
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const content = activeTab === 'html' ? code.html : 
                                   activeTab === 'css' ? code.css : code.js
                    handleCopy(content, activeTab)
                  }}
                >
                  {copied === activeTab ? (
                    <Check className="h-4 w-4 mr-2" />
                  ) : (
                    <Copy className="h-4 w-4 mr-2" />
                  )}
                  {copied === activeTab ? 'Copiado!' : 'Copiar'}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const content = activeTab === 'html' ? code.html : 
                                   activeTab === 'css' ? code.css : code.js
                    const extension = activeTab === 'html' ? 'html' : 
                                     activeTab === 'css' ? 'css' : 'js'
                    const filename = activeTab === 'html' ? 
                                    `${config.title.replace(/\s+/g, '_')}.${extension}` :
                                    activeTab === 'css' ? 'form-styles.css' : 'form-handler.js'
                    handleDownload(content, filename)
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Baixar
                </Button>
              </div>
            </div>

            <div className="flex-1 relative">
              <Textarea
                readOnly
                value={
                  activeTab === 'html' ? code.html : 
                  activeTab === 'css' ? code.css : code.js
                }
                className="h-full font-mono text-sm resize-none"
                style={{ minHeight: '400px' }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="space-y-1">
              <p><strong>Instruções de uso:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Copie o HTML e adicione onde quiser o formulário</li>
                <li>Copie o CSS (com tag &lt;style&gt;) e adicione no &lt;head&gt; ou junto ao HTML</li>
                <li>Copie o JS (com tag &lt;script&gt;) e adicione antes do &lt;/body&gt; ou junto ao HTML</li>
                <li>Todos os códigos funcionam independentemente</li>
              </ul>
            </div>
            {config.webhookUrl && (
              <div className="text-right space-y-1">
                <p><strong>Webhook configurado:</strong></p>
                <code className="text-xs bg-muted px-2 py-1 rounded">{config.webhookUrl}</code>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
