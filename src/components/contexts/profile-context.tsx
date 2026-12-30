import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { storage } from '#imports';

export type savedField = {
  label: string,
  fieldValue: string,
  type: string,
  keyTerms: string[],
  similarQuestions: string[],
  similarResponses: string[],
  id: string,
}

export interface Profile {
  label: string;
  value: string;
  savedFields: savedField[];
}

// Type for local store
interface StoredProfiles {
  profiles: Profile[];
  activeProfile: Profile;
}

// Type for components
interface ProfileContextType {
  profiles: Profile[];
  activeProfile: Profile;
  selectProfile: (value: string) => void;
  setProfiles: Dispatch<SetStateAction<Profile[]>>;
  saveFieldToProfile: (savedField: savedField) => void;
}

const DEFAULT_PROFILE: Profile = { label: 'Default', value: 'default', savedFields: [] };

const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [activeProfile, setActiveProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [profiles, setProfiles] = useState<Profile[]>([activeProfile]);

  useEffect(() => {
    const fetchProfiles = async () => {
      const storedProfiles = await storage.getItem<StoredProfiles>('local:profiles');

      if (storedProfiles) {
        if (!Array.isArray(storedProfiles.activeProfile.savedFields)) {
          storedProfiles.activeProfile.savedFields = [];
        }

        setProfiles(storedProfiles.profiles);
        setActiveProfile(storedProfiles.activeProfile);
      } else {
        // New user, set up default
        const newUserProfiles: StoredProfiles = {
          profiles: profiles,
          activeProfile: activeProfile,
        };
        await storage.setItem<StoredProfiles>('local:profiles', newUserProfiles);
        // setProfiles(newUserProfiles.profiles);
        // setActiveProfile(newUserProfiles.activeProfile);
      }
    };

    fetchProfiles();
  }, []);

  const selectProfile = async (value: string) => {
    const selectedProfile = profiles.find((p) => p.value === value);
    if (selectedProfile) {
        setActiveProfile(selectedProfile);
        await storage.setItem<StoredProfiles>('local:profiles', {
        profiles: profiles,
        activeProfile: selectedProfile,
        });
    }
  };

  const saveFieldToProfile = async (savedField: savedField) => {
    // Save new field to current active profile in both current and all logged profiles.
    const updatedActiveProfile: Profile = {
      ...activeProfile,
      savedFields: [...activeProfile.savedFields, savedField],
    }

    const selectedProfile: Profile | undefined = profiles.find((p) => p.value === activeProfile.value);
    let updatedProfiles: Profile[] = profiles;
    if (selectedProfile) {
      updatedProfiles = (
        profiles.map((prevProfile: Profile) => (
            prevProfile.value == selectedProfile.value ? updatedActiveProfile : prevProfile
        ))
      )
    }
    setActiveProfile(updatedActiveProfile);
    if (selectedProfile) {
      setProfiles(updatedProfiles);
    }

    await storage.setItem<StoredProfiles>('local:profiles', {
      profiles: updatedProfiles,
      activeProfile: updatedActiveProfile,
    });
  }

  return (
    <ProfileContext.Provider
      value={{ profiles, activeProfile, selectProfile, setProfiles, saveFieldToProfile }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
