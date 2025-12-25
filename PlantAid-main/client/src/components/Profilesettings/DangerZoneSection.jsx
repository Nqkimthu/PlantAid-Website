import { AlertTriangle } from "lucide-react";
import Button from "../common/Button";

export function DangerZoneSection({ onDeleteHistory, onDeleteAccount }) {
  return (
    <div className="bg-white rounded-lg border border-red-200 p-6">
      <h2 className="text-xl font-bold text-red-600 mb-2 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5" />
        Danger Zone
      </h2>
      <p className="text-sm text-gray-600 mb-6">
        These actions are permanent and cannot be undone.
      </p>

      <div className="space-y-4">
        {/* Delete All History */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-gray-200 rounded-lg">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Delete All History</h3>
            <p className="text-sm text-gray-600">
              Remove all your scan history and plant detection records.
            </p>
          </div>
          <Button
            variant="danger-outline"
            onClick={onDeleteHistory}
          >
            Delete History
          </Button>
        </div>

        {/* Delete Account */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-red-300 rounded-lg bg-red-50">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Delete Account</h3>
            <p className="text-sm text-gray-600">
              Permanently delete your account and all associated data.
            </p>
          </div>
          <Button
            variant="danger"
            onClick={onDeleteAccount}
          >
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
