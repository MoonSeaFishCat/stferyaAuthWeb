# Plugins

## Element Plus Plugin

The Element Plus plugin (`element-plus.ts`) registers all Element Plus icons globally, making them available throughout the application.

### Usage

The plugin is automatically registered in `main.ts`. Icons can be used in components like this:

```vue
<template>
  <el-icon><Edit /></el-icon>
</template>
```

## SweetAlert2 Alerts Plugin

The alerts plugin (`alerts.ts`) provides standardized alert, confirm, and toast helpers using SweetAlert2.

### Usage in Components

#### Using the composable

```vue
<script setup lang="ts">
import { useAlerts } from '@/plugins/alerts'

const { alert, confirm, success, error, warning, toast } = useAlerts()

const handleDelete = async () => {
  const result = await confirm({
    title: 'Are you sure?',
    text: 'This action cannot be undone',
    icon: 'warning'
  })
  
  if (result.isConfirmed) {
    // Perform delete action
    success('Item deleted successfully')
  }
}

const showNotification = () => {
  toast({
    title: 'Changes saved',
    icon: 'success',
    position: 'top-end'
  })
}
</script>
```

#### Direct imports

```typescript
import { showSuccess, showError, showConfirm, showToast } from '@/plugins/alerts'

// Show success message
await showSuccess('Operation completed successfully')

// Show error message
await showError('Something went wrong', 'Error Title')

// Show confirmation dialog
const result = await showConfirm({
  title: 'Delete item?',
  text: 'This cannot be undone',
  confirmButtonText: 'Yes, delete it',
  cancelButtonText: 'Cancel'
})

if (result.isConfirmed) {
  // User clicked confirm
}

// Show toast notification
showToast({
  title: 'Saved',
  icon: 'success',
  timer: 2000
})
```

### Available Methods

- `showAlert(options)` - Simple alert dialog
- `showConfirm(options)` - Confirmation dialog with cancel button
- `showSuccess(message, title?)` - Success message
- `showError(message, title?)` - Error message
- `showWarning(message, title?)` - Warning message
- `showToast(options)` - Toast notification

### Migration from Element Plus Messages

When migrating from Element Plus message components to SweetAlert2:

```typescript
// Before (Element Plus)
ElMessage.success('Success message')
ElMessage.error('Error message')
ElMessageBox.confirm('Are you sure?', 'Warning')

// After (SweetAlert2)
showSuccess('Success message')
showError('Error message')
showConfirm({ title: 'Warning', text: 'Are you sure?' })
```
