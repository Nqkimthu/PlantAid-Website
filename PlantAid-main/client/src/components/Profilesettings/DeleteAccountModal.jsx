import { useState, useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import Button from "../common/Button";

export function DeleteAccountModal({ show, onClose, onConfirm }) {
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  // Handle Escape key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        handleClose();
      }
    }

    if (show) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [show]);

  if (!show) return null;

  const handleConfirm = () => {
    const success = onConfirm(deleteConfirmText);
    if (success !== false) {
      setDeleteConfirmText("");
    }
  };

  const handleClose = () => {
    setDeleteConfirmText("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Delete Account?</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Are you sure you want to delete your account? This will permanently remove
          all your data, including your profile, scan history, and settings. This
          action cannot be undone.
        </p>
        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-2">
            Type <span className="font-bold">DELETE</span> to confirm:
          </label>
          <input
            type="text"
            value={deleteConfirmText}
            onChange={(e) => setDeleteConfirmText(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm"
            placeholder="Type DELETE"
          />
        </div>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            disabled={deleteConfirmText !== "DELETE"}
          >
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
