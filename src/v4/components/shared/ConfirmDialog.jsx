import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from '@headlessui/react'

export default function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirm' }) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/20 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl" style={{ fontFamily: 'Sora, sans-serif' }}>
          <DialogTitle className="text-lg font-bold text-gray-900">{title}</DialogTitle>
          <p className="mt-2 text-sm text-gray-500">{message}</p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={onClose} className="rounded-xl px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
            <button onClick={() => { onConfirm(); onClose() }}
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500">
              {confirmLabel}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
