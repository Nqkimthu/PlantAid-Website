import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ProfileInformationSection } from "./InformationSection";
import { PasswordSection } from "./PasswordSection";
import { DangerZoneSection } from "./DangerZoneSection";
import Toast, { useToast } from "../common/Toast";
import { DeleteHistoryModal } from "./DeleteHistoryModal";
import { DeleteAccountModal } from "./DeleteAccountModal";
import { useAuth } from "../../contexts/AuthContext";
import { API_BASE } from "../../utils/api";

export function ProfileSettings() {
    const { user, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    const { toast, showToast, hideToast } = useToast();

    // Profile state - initialized from user context
    const [displayName, setDisplayName] = useState("");
    const [email, setEmail] = useState("");

    // Initialize from user data
    useEffect(() => {
        if (user) {
            setDisplayName(user.user_metadata?.display_name || user.user_metadata?.full_name || "");
            setEmail(user.email || "");
        }
    }, [user]);

    // Password state
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Modal states
    const [showDeleteHistoryModal, setShowDeleteHistoryModal] = useState(false);
    const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);

    // UI states
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);



    // Handle save profile
    const handleSaveProfile = async () => {
        const newErrors = {};

        // Validation
        if (!displayName.trim()) {
            newErrors.displayName = "Display name is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            showToast("Please fix the errors before saving", "error");
            return;
        }

        // Check if anything actually changed
        const currentDisplayName = user?.user_metadata?.display_name || user?.user_metadata?.full_name || "";
        if (displayName.trim() === currentDisplayName) {
            showToast("No changes to save", "info");
            return;
        }

        setIsSaving(true);
        setErrors({});

        try {
            const response = await fetch(`${API_BASE}/api/auth/profile`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    displayName: displayName.trim(),
                }),
            });

            const data = await response.json();

            if (data.success) {
                // Update user context immediately (reflects in Header, etc.)
                updateUser({
                    display_name: displayName.trim(),
                    full_name: displayName.trim(),
                });

                showToast("Profile updated successfully!", "success");
            } else {
                showToast(data.error || "Failed to save profile", "error");
            }
        } catch (err) {
            console.error("Save profile error:", err);
            showToast("Failed to save profile. Please try again.", "error");
        } finally {
            setIsSaving(false);
        }
    };

    // Handle password change
    const handleChangePassword = async () => {
        const newErrors = {};

        if (!currentPassword) {
            newErrors.currentPassword = "Current password is required";
        }

        if (!newPassword) {
            newErrors.newPassword = "New password is required";
        } else if (newPassword.length < 6) {
            newErrors.newPassword = "Password must be at least 6 characters";
        }

        if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            showToast("Please fix the errors before saving", "error");
            return;
        }

        setIsChangingPassword(true);
        setErrors({});

        try {
            const response = await fetch(`${API_BASE}/api/auth/change-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    currentPassword,
                    newPassword,
                }),
            });

            const data = await response.json();

            if (data.success) {
                setCurrentPassword("");
                setNewPassword("");
                setConfirmPassword("");
                showToast("Password changed successfully!", "success");
            } else {
                showToast(data.error || "Failed to change password", "error");
            }
        } catch (err) {
            console.error("Change password error:", err);
            showToast("Failed to change password. Please try again.", "error");
        } finally {
            setIsChangingPassword(false);
        }
    };

    // Handle delete history
    const handleDeleteHistory = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/auth/history`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id }),
            });

            const data = await response.json();

            if (data.success) {
                setShowDeleteHistoryModal(false);
                showToast("All scan history has been deleted", "success");
            } else {
                showToast(data.error || "Failed to delete history", "error");
            }
        } catch (err) {
            console.error("Delete history error:", err);
            showToast("Failed to delete history. Please try again.", "error");
        }
    };

    // Handle delete account
    const handleDeleteAccount = async (confirmText) => {
        if (confirmText !== "DELETE") {
            showToast("Please type DELETE to confirm", "error");
            return false;
        }

        try {
            const response = await fetch(`${API_BASE}/api/auth/account`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id }),
            });

            const data = await response.json();

            if (data.success) {
                setShowDeleteAccountModal(false);
                showToast("Account deleted successfully. Redirecting...", "success");

                // Logout and redirect
                setTimeout(() => {
                    logout();
                    navigate("/");
                }, 2000);

                return true;
            } else {
                showToast(data.error || "Failed to delete account", "error");
                return false;
            }
        } catch (err) {
            console.error("Delete account error:", err);
            showToast("Failed to delete account. Please try again.", "error");
            return false;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Toast Notification */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl text-gray-900 mb-2">Profile Settings</h1>
                <p className="text-gray-600">Manage your account settings and preferences</p>
            </div>



            {/* Profile Information Section */}
            <ProfileInformationSection
                displayName={displayName}
                setDisplayName={setDisplayName}
                email={email}
                errors={errors}
                isSaving={isSaving}
                onSave={handleSaveProfile}
            />

            {/* Password Section */}
            <PasswordSection
                currentPassword={currentPassword}
                setCurrentPassword={setCurrentPassword}
                newPassword={newPassword}
                setNewPassword={setNewPassword}
                confirmPassword={confirmPassword}
                setConfirmPassword={setConfirmPassword}
                errors={errors}
                isChangingPassword={isChangingPassword}
                onChangePassword={handleChangePassword}
            />

            {/* Danger Zone Section */}
            <DangerZoneSection
                onDeleteHistory={() => setShowDeleteHistoryModal(true)}
                onDeleteAccount={() => setShowDeleteAccountModal(true)}
            />

            {/* Delete History Modal */}
            <DeleteHistoryModal
                show={showDeleteHistoryModal}
                onClose={() => setShowDeleteHistoryModal(false)}
                onConfirm={handleDeleteHistory}
            />

            {/* Delete Account Modal */}
            <DeleteAccountModal
                show={showDeleteAccountModal}
                onClose={() => setShowDeleteAccountModal(false)}
                onConfirm={handleDeleteAccount}
            />
        </div>
    );
}
