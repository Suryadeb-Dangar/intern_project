import Settings from "../../../components/settings/Settings";
import { SalesSettingsData } from "../../../data/SalesSettingsData";

const SalesSettingsPage = () => {
  return (
    <Settings
      variant="sales"
      data={SalesSettingsData}
    />
  );
};

export default SalesSettingsPage;