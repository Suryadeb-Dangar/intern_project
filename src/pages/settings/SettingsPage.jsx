import Settings from "../../components/settings/Settings";
import { BrokerSettingsData } from "../../data/BrokerSettingsData";

const SettingsPage = () => {
  return (
   <Settings
  variant="broker"
  data={BrokerSettingsData}
/>
  );
};

export default SettingsPage;