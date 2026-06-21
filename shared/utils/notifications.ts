import type { NotificationColor } from '@nuxt/ui'

type ToastType = 'success' | 'error' | 'warning' | 'info'

const colorMap: Record<ToastType, NotificationColor> = {
  success: 'green',
  error: 'red',
  warning: 'amber',
  info: 'blue',
}

export const showToastMessage = (
  toast: any,
  message: string,
  type: ToastType = 'info',
  title: string | null = null,
  color: NotificationColor | null = null
) => {
    const title_ = title || capitalize(type)
    const color_ = color || colorMap[type]

    toast.add({
        title: title_,
        description: message,
        color: color_,
        timeout: 5000,
    })
}