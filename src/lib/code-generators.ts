import { FormConfig, FormElement, CodeOutput } from '@/types/form-builder'

export function generateHTML(config: FormConfig): string {
  const { elements, title, description, submitButton } = config

  const elementHTML = elements.map(element => generateElementHTML(element)).join('\n        ')

  return `<!-- Formulário Gerado Automaticamente -->
<div class="form-container">
    <form id="${config.id}" class="form" method="${config.settings?.method || 'POST'}"${config.webhookUrl ? ` action="${config.webhookUrl}"` : ''}>
        <div class="form-header">
            <h2 class="form-title">${title}</h2>
            ${description ? `<p class="form-description">${description}</p>` : ''}
        </div>
        
        <div class="form-fields">
            ${elementHTML}
        </div>
        
        <button type="submit" class="submit-button">
            ${submitButton?.text || 'Enviar'}
        </button>
    </form>
</div>`
}

function generateElementHTML(element: FormElement): string {
  switch (element.type) {
    case 'input':
      return `<div class="form-field">
                ${element.label ? `<label for="${element.name}" class="field-label">${element.label}${element.required ? ' *' : ''}</label>` : ''}
                <input 
                    type="${element.inputType || 'text'}" 
                    id="${element.name}" 
                    name="${element.name}"
                    ${element.placeholder ? `placeholder="${element.placeholder}"` : ''}
                    ${element.required ? 'required' : ''}
                    class="field-input"
                    ${element.validation?.minLength ? `minlength="${element.validation.minLength}"` : ''}
                    ${element.validation?.maxLength ? `maxlength="${element.validation.maxLength}"` : ''}
                    ${element.validation?.pattern ? `pattern="${element.validation.pattern}"` : ''}
                    ${element.validation?.min ? `min="${element.validation.min}"` : ''}
                    ${element.validation?.max ? `max="${element.validation.max}"` : ''}
                />
            </div>`
    
    case 'textarea':
      return `<div class="form-field">
                ${element.label ? `<label for="${element.name}" class="field-label">${element.label}${element.required ? ' *' : ''}</label>` : ''}
                <textarea 
                    id="${element.name}" 
                    name="${element.name}"
                    ${element.placeholder ? `placeholder="${element.placeholder}"` : ''}
                    ${element.required ? 'required' : ''}
                    class="field-textarea"
                    ${element.validation?.minLength ? `minlength="${element.validation.minLength}"` : ''}
                    ${element.validation?.maxLength ? `maxlength="${element.validation.maxLength}"` : ''}
                ></textarea>
            </div>`
    
    case 'select':
      const selectOptions = element.options?.map(option => 
        `<option value="${option}">${option}</option>`
      ).join('\n                    ') || ''
      
      return `<div class="form-field">
                ${element.label ? `<label for="${element.name}" class="field-label">${element.label}${element.required ? ' *' : ''}</label>` : ''}
                <select 
                    id="${element.name}" 
                    name="${element.name}"
                    ${element.required ? 'required' : ''}
                    class="field-select"
                >
                    <option value="">Selecione uma opção</option>
                    ${selectOptions}
                </select>
            </div>`
    
    case 'checkbox':
      return `<div class="form-field checkbox-field">
                <input 
                    type="checkbox" 
                    id="${element.name}" 
                    name="${element.name}"
                    value="1"
                    ${element.required ? 'required' : ''}
                    class="field-checkbox"
                />
                ${element.label ? `<label for="${element.name}" class="checkbox-label">${element.label}${element.required ? ' *' : ''}</label>` : ''}
            </div>`
    
    case 'radio':
      const radioOptions = element.options?.map((option, index) => 
        `<div class="radio-option">
                    <input 
                        type="radio" 
                        id="${element.name}_${index}" 
                        name="${element.name}"
                        value="${option}"
                        ${element.required ? 'required' : ''}
                        class="field-radio"
                    />
                    <label for="${element.name}_${index}" class="radio-label">${option}</label>
                </div>`
      ).join('\n                ') || ''
      
      return `<div class="form-field radio-field">
                ${element.label ? `<fieldset><legend class="field-label">${element.label}${element.required ? ' *' : ''}</legend>` : ''}
                ${radioOptions}
                ${element.label ? '</fieldset>' : ''}
            </div>`
    
    case 'button':
      return `<button 
                type="${element.buttonType || 'button'}" 
                class="form-button"
            >
                ${element.label}
            </button>`
    
    case 'label':
      return `<div class="form-field">
                <div class="standalone-label">${element.label}</div>
            </div>`
    
    default:
      return ''
  }
}

export function generateCSS(config: FormConfig): string {
  const { styles } = config

  return `<style>
/* Form Styles - Auto Generated */
.form-container {
    max-width: ${styles?.maxWidth || '600px'};
    margin: 0 auto;
    padding: ${styles?.padding || '20px'};
    font-family: ${styles?.fontFamily || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'};
    background-color: ${styles?.backgroundColor || '#ffffff'};
    border-radius: ${styles?.borderRadius || '8px'};
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.form-header {
    text-align: center;
    margin-bottom: 20px;
}

.form-title {
    font-size: 24px;
    font-weight: bold;
    color: #333;
    margin: 0 0 8px 0;
}

.form-description {
    font-size: 16px;
    color: #666;
    margin: 0;
}

.form-fields {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.field-label,
.checkbox-label,
.radio-label {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
    margin: 0;
}

.field-input,
.field-textarea,
.field-select {
    padding: 12px 16px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 16px;
    background-color: #ffffff;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.field-input:focus,
.field-textarea:focus,
.field-select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.field-textarea {
    min-height: 100px;
    resize: vertical;
}

.checkbox-field {
    flex-direction: row;
    align-items: center;
    gap: 8px;
}

.field-checkbox,
.field-radio {
    width: 16px;
    height: 16px;
    accent-color: #3b82f6;
}

.radio-field {
    gap: 12px;
}

.radio-field fieldset {
    border: none;
    padding: 0;
    margin: 0;
}

.radio-field legend {
    padding: 0;
    margin-bottom: 8px;
}

.radio-option {
    display: flex;
    align-items: center;
    gap: 8px;
}

.submit-button {
    padding: 14px 32px;
    background-color: ${config.submitButton?.backgroundColor || '#3b82f6'};
    color: ${config.submitButton?.color || '#ffffff'};
    border: none;
    border-radius: 6px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
    align-self: flex-start;
}

.submit-button:hover {
    background-color: ${config.submitButton?.backgroundColor ? 
      `color-mix(in srgb, ${config.submitButton.backgroundColor} 90%, black)` : 
      '#2563eb'};
}

.submit-button:active {
    transform: translateY(1px);
}

.form-button {
    padding: 10px 20px;
    background-color: #6b7280;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
    transition: background-color 0.2s;
    align-self: flex-start;
}

.form-button:hover {
    background-color: #4b5563;
}

.standalone-label {
    font-size: 16px;
    font-weight: 500;
    color: #374151;
}

/* Responsive Design */
@media (max-width: 600px) {
    .form-container {
        padding: 16px;
        margin: 10px;
    }
    
    .form-title {
        font-size: 20px;
    }
    
    .submit-button {
        width: 100%;
    }
}

/* Error States */
.field-input:invalid,
.field-textarea:invalid,
.field-select:invalid {
    border-color: #ef4444;
}

.field-input:invalid:focus,
.field-textarea:invalid:focus,
.field-select:invalid:focus {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}
</style>`
}

export function generateJS(config: FormConfig): string {
  if (!config.webhookUrl) {
    return `<script>
// No webhook URL configured - form will use default browser submission
</script>`
  }

  return `<script>
// Form Handler - Auto Generated
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('${config.id}')
    
    if (!form) {
        console.error('Form not found with ID: ${config.id}')
        return
    }
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault()
        
        // Get form data
        const formData = new FormData(form)
        const data = {}
        
        // Convert FormData to regular object
        for (let [key, value] of formData.entries()) {
            // Handle multiple values (like checkboxes with same name)
            if (data[key]) {
                if (Array.isArray(data[key])) {
                    data[key].push(value)
                } else {
                    data[key] = [data[key], value]
                }
            } else {
                data[key] = value
            }
        }
        
        // Add metadata
        const submission = {
            formId: '${config.id}',
            formTitle: '${config.title}',
            submittedAt: new Date().toISOString(),
            data: data
        }
        
        try {
            // Show loading state
            const submitButton = form.querySelector('[type="submit"]')
            const originalText = submitButton.textContent
            submitButton.textContent = 'Enviando...'
            submitButton.disabled = true
            
            // Send to webhook
            const response = await fetch('${config.webhookUrl}', {
                method: '${config.settings?.method || 'POST'}',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(submission)
            })
            
            if (response.ok) {
                // Success feedback
                showMessage('Formulário enviado com sucesso!', 'success')
                form.reset()
            } else {
                throw new Error(\`HTTP \${response.status}: \${response.statusText}\`)
            }
        } catch (error) {
            console.error('Error submitting form:', error)
            showMessage('Erro ao enviar formulário. Tente novamente.', 'error')
        } finally {
            // Reset button state
            const submitButton = form.querySelector('[type="submit"]')
            submitButton.textContent = originalText
            submitButton.disabled = false
        }
    })
    
    function showMessage(message, type) {
        // Create message element
        const messageEl = document.createElement('div')
        messageEl.textContent = message
        messageEl.style.cssText = \`
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 6px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            background-color: \${type === 'success' ? '#10b981' : '#ef4444'};
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            animation: slideInRight 0.3s ease;
        \`
        
        document.body.appendChild(messageEl)
        
        // Remove after 5 seconds
        setTimeout(() => {
            messageEl.style.animation = 'slideOutRight 0.3s ease'
            setTimeout(() => {
                document.body.removeChild(messageEl)
            }, 300)
        }, 5000)
    }
    
    // Add animations
    const style = document.createElement('style')
    style.textContent = \`
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    \`
    document.head.appendChild(style)
})

// Utility function to manually submit form data (can be called from other scripts)
window.submitFormData = async function(formId, additionalData = {}) {
    const form = document.getElementById(formId)
    if (!form) return
    
    const formData = new FormData(form)
    const data = {}
    
    for (let [key, value] of formData.entries()) {
        data[key] = value
    }
    
    const submission = {
        formId: formId,
        formTitle: '${config.title}',
        submittedAt: new Date().toISOString(),
        data: { ...data, ...additionalData }
    }
    
    try {
        const response = await fetch('${config.webhookUrl}', {
            method: '${config.settings?.method || 'POST'}',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(submission)
        })
        
        return response.ok
    } catch (error) {
        console.error('Manual submission error:', error)
        return false
    }
}
</script>`
}

export function generateCode(config: FormConfig): CodeOutput {
  return {
    html: generateHTML(config),
    css: generateCSS(config),
    js: generateJS(config)
  }
}
