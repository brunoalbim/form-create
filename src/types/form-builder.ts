export interface FormElement {
  id: string
  type: 'input' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'button' | 'label'
  label: string
  name: string
  placeholder?: string
  required?: boolean
  options?: string[] // Para select, radio
  inputType?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' // Para input
  buttonType?: 'submit' | 'button' | 'reset' // Para button
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
    min?: number
    max?: number
  }
  styles?: {
    width?: string
    className?: string
  }
  position: {
    x: number
    y: number
  }
}

export interface FormConfig {
  id: string
  title: string
  description?: string
  webhookUrl?: string
  elements: FormElement[]
  styles?: {
    backgroundColor?: string
    padding?: string
    borderRadius?: string
    maxWidth?: string
    fontFamily?: string
  }
  submitButton?: {
    text: string
    backgroundColor?: string
    color?: string
  }
  settings?: {
    includeCSS?: boolean
    includeJS?: boolean
    method?: 'GET' | 'POST'
  }
}

export interface DragItem {
  type: FormElement['type']
  label: string
  icon: string
}

export interface DropResult {
  elementType: FormElement['type']
  position: {
    x: number
    y: number
  }
}

export interface BuilderState {
  config: FormConfig
  selectedElement: FormElement | null
  isDragging: boolean
  previewMode: boolean
}

export interface CodeOutput {
  html: string
  css: string
  js: string
}
