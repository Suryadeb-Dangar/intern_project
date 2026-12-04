export const BrokerSettingsData = {
  header: {
    title: "System Configuration",
    subtitle:
      "Manage your account, security and interface preferences.",
  },

  security: {
    title: "🛡 Security & Authorization",
    badge: "HIGH PROTECTION",

    options: [
      {
        title: "Biometric Login",
        subtitle: "Use FaceID or TouchID",
        enabled: true,
      },
      {
        title: "Two-Factor (2FA)",
        subtitle: "Authenticator App or SMS",
        enabled: false,
      },
    ],

    password: {
      title: "Master Password",
      subtitle: "Last updated 12 days ago",
      button: "CHANGE PASSWORD",
    },

    sessions: {
      title: "Active Sessions",
      subtitle: "3 devices currently authorized",
      link: "VIEW ALL SESSIONS",
    },
  },

  alerts: {
    title: "🔔 Alert Protocols",

    sections: [
      {
        title: "MARKET EVENTS",
        items: [
          {
            title: "Price Volatility Alerts",
            enabled: true,
          },
          {
            title: "Transaction Confirmation",
            enabled: true,
          },
        ],
      },
      {
        title: "MARKETING & NEWS",
        items: [
          {
            title: "Market Briefings",
            enabled: false,
          },
          {
            title: "Exclusive Offers",
            enabled: true,
          },
        ],
      },
    ],
  },

  interfaceData: {
  title: "👁 Interface",

  display: {
    title: "DISPLAY",
    label: "Dark Mode",
  },

  language: {
    title: "PRIMARY LANGUAGE",
    default: "English (Global)",
    options: [
      "English (Global)",
      "Hindi",
      "French",
    ],
  },

  currency: {
    title: "REFERENCE CURRENCY",
    default: "INR - Indian Rupee (₹)",
    options: [
      "INR - Indian Rupee (₹)",
      "USD - United States Dollar ($)",
      "EUR - Euro (€)",
    ],
  },
},
support: {
  title: "📄 Support & Legal",

  subtitle:
    "Help, privacy and legal information.",

  items: [
    {
      title: "Help Center",
      subtitle: "Browse FAQs and documentation.",
      button: "OPEN",
    },
    {
      title: "Privacy Policy",
      subtitle: "View how your data is protected.",
      button: "VIEW",
    },
    {
      title: "Terms & Conditions",
      subtitle: "Read the latest user agreement.",
      button: "READ",
    },
  ],
},
  saveSection: {
    title: "Ready to apply your changes?",
    subtitle:
      "Changes won't take effect until you save them.",
    button: "Save Configuration",
  },
};