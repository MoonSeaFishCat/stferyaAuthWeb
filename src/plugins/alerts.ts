import Swal from 'sweetalert2'

/**
 * SweetAlert2 wrapper providing standardized alert, confirm, and toast helpers
 */

export interface AlertOptions {
  title?: string
  text?: string
  icon?: 'success' | 'error' | 'warning' | 'info' | 'question'
  confirmButtonText?: string
  cancelButtonText?: string
  html?: string
}

export interface ToastOptions {
  title?: string
  icon?: 'success' | 'error' | 'warning' | 'info' | 'question'
  position?: 'top' | 'top-start' | 'top-end' | 'center' | 'center-start' | 'center-end' | 'bottom' | 'bottom-start' | 'bottom-end'
  timer?: number
}

/**
 * Show a simple alert dialog
 */
export const showAlert = (options: AlertOptions) => {
  return Swal.fire({
    title: options.title || 'Alert',
    text: options.text,
    html: options.html,
    icon: options.icon || 'info',
    confirmButtonText: options.confirmButtonText || 'OK',
    confirmButtonColor: '#409eff'
  })
}

/**
 * Show a confirmation dialog
 */
export const showConfirm = (options: AlertOptions) => {
  return Swal.fire({
    title: options.title || 'Are you sure?',
    text: options.text,
    html: options.html,
    icon: options.icon || 'question',
    showCancelButton: true,
    confirmButtonText: options.confirmButtonText || 'Confirm',
    cancelButtonText: options.cancelButtonText || 'Cancel',
    confirmButtonColor: '#409eff',
    cancelButtonColor: '#909399'
  })
}

/**
 * Show a success message
 */
export const showSuccess = (message: string, title?: string) => {
  return showAlert({
    title: title || 'Success',
    text: message,
    icon: 'success'
  })
}

/**
 * Show an error message
 */
export const showError = (message: string, title?: string) => {
  return showAlert({
    title: title || 'Error',
    text: message,
    icon: 'error'
  })
}

/**
 * Show a warning message
 */
export const showWarning = (message: string, title?: string) => {
  return showAlert({
    title: title || 'Warning',
    text: message,
    icon: 'warning'
  })
}

/**
 * Show a toast notification
 */
export const showToast = (options: ToastOptions) => {
  const Toast = Swal.mixin({
    toast: true,
    position: options.position || 'top-end',
    showConfirmButton: false,
    timer: options.timer || 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer)
      toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
  })

  return Toast.fire({
    icon: options.icon || 'success',
    title: options.title
  })
}

/**
 * Composable for using alerts in Vue components
 */
export const useAlerts = () => {
  return {
    alert: showAlert,
    confirm: showConfirm,
    success: showSuccess,
    error: showError,
    warning: showWarning,
    toast: showToast
  }
}

export default {
  showAlert,
  showConfirm,
  showSuccess,
  showError,
  showWarning,
  showToast,
  useAlerts
}
