import { AppProviders } from "./src/app/providers/AppProviders";
import { AppNavigator } from "./src/app/navigation/AppNavigator";
import "./global.css";

export default function App() {
  return (
    <AppProviders>
      <AppNavigator />
    </AppProviders>
  );
}