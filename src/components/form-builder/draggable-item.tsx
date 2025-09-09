"use client"

import React from 'react'
import { useDraggable } from '@dnd-kit/core'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { DragItem } from '@/types/form-builder'
import { 
  Type, 
  AlignLeft, 
  ChevronDown, 
  CheckSquare, 
  Circle, 
  MousePointer,
  Tag
} from 'lucide-react'

interface DraggableItemProps {
  item: DragItem
}

const iconMap = {
  input: Type,
  textarea: AlignLeft,
  select: ChevronDown,
  checkbox: CheckSquare,
  radio: Circle,
  button: MousePointer,
  label: Tag
}

export function DraggableItem({ item }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `draggable-${item.type}`,
    data: {
      type: item.type,
      label: item.label
    }
  })

  const Icon = iconMap[item.type]

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  return (
    <Button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      variant="outline"
      className={cn(
        "w-full justify-start gap-2 h-12 cursor-grab active:cursor-grabbing",
        isDragging && "opacity-50"
      )}
    >
      <Icon className="h-4 w-4" />
      {item.label}
    </Button>
  )
}
