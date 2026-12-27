import { ProfileProvider } from "@/components/contexts/profile-context";
import MainScreen from "./screen-main";
import EditFieldScreen from "./screen-edit-field";
import { MemoryRouter, Routes, Route } from "react-router";

export default function App() {
  return (
    <ProfileProvider>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<MainScreen />} />
          <Route path="/edit-field" element={<EditFieldScreen />} />
        </Routes>
      </MemoryRouter>
    </ProfileProvider>
  );
}
