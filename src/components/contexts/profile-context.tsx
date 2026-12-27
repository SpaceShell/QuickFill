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

export interface Profile {
  label: string;
  value: string;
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
}

const DEFAULT_PROFILE: Profile = { label: 'Default', value: 'default' };

const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profiles, setProfiles] = useState<Profile[]>([DEFAULT_PROFILE]);
  const [activeProfile, setActiveProfile] = useState<Profile>(DEFAULT_PROFILE);

  useEffect(() => {
    const fetchProfiles = async () => {
      const storedProfiles = await storage.getItem<StoredProfiles>('local:profiles');

      if (storedProfiles) {
        setProfiles(storedProfiles.profiles);
        setActiveProfile(storedProfiles.activeProfile);
      } else {
        // New user, set up default
        const newUserProfiles: StoredProfiles = {
          profiles: [DEFAULT_PROFILE],
          activeProfile: DEFAULT_PROFILE,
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
        profiles,
        activeProfile: selectedProfile,
        });
    }
  };

  return (
    <ProfileContext.Provider
      value={{ profiles, activeProfile, selectProfile, setProfiles }}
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
