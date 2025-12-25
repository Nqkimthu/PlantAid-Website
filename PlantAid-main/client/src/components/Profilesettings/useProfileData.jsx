import { useState, useEffect } from "react";

/**
 * Custom hook for managing profile data with localStorage persistence
 */
export function useProfileData() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState("");

  // Load profile data from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        setDisplayName(profile.displayName || "");
        setEmail(profile.email || "");
        setProfileImage(profile.profileImage || "");
      } catch (error) {
        console.error("Error loading profile data:", error);
      }
    }
  }, []);

  // Save profile data to localStorage
  const saveProfile = async (name, emailAddress, image) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const profile = {
            displayName: name,
            email: emailAddress,
            profileImage: image,
            updatedAt: new Date().toISOString(),
          };

          localStorage.setItem("userProfile", JSON.stringify(profile));
          
          // Dispatch custom event to notify other components
          window.dispatchEvent(new Event("profileUpdated"));
          
          resolve(true);
        } catch (error) {
          console.error("Error saving profile:", error);
          resolve(false);
        }
      }, 1000);
    });
  };

  // Delete all scan history
  const deleteHistory = () => {
    try {
      localStorage.removeItem("scanHistory");
      localStorage.removeItem("plantDetections");
      localStorage.removeItem("plantCareHistory");
      localStorage.removeItem("savedPlants");
      return true;
    } catch (error) {
      console.error("Error deleting history:", error);
      return false;
    }
  };

  // Delete account and all associated data
  const deleteAccount = () => {
    try {
      // Clear all user-related data
      localStorage.removeItem("userProfile");
      localStorage.removeItem("userPasswordHash");
      localStorage.removeItem("scanHistory");
      localStorage.removeItem("plantDetections");
      localStorage.removeItem("plantCareHistory");
      localStorage.removeItem("savedPlants");
      localStorage.removeItem("userPreferences");
      
      // Clear all localStorage
      localStorage.clear();
      
      return true;
    } catch (error) {
      console.error("Error deleting account:", error);
      return false;
    }
  };

  return {
    displayName,
    setDisplayName,
    email,
    setEmail,
    profileImage,
    setProfileImage,
    saveProfile,
    deleteHistory,
    deleteAccount,
  };
}