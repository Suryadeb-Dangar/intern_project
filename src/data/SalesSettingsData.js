export const SalesSettingsData = {
    header: {
        title: "Salesperson Settings",
        subtitle:
            "Manage your profile, preferences and sales workspace.",
    },

    security: {
        title: "🔒 Account Security",
        badge: "RECOMMENDED",

        options: [
            {
                title: "Fingerprint Login",
                subtitle: "Use your fingerprint to sign in",
                enabled: true,
            },
            {
                title: "Email Verification",
                subtitle: "Receive a verification code by email",
                enabled: true,
            },
        ],

        password: {
            title: "Login Password",
            subtitle: "Last changed 5 days ago",
            button: "UPDATE PASSWORD",
        },

        sessions: {
            title: "Logged-in Devices",
            subtitle: "2 active devices",
            link: "MANAGE DEVICES",
        },
    },

    alerts: {
        title: "🔔 Sales Alerts",

        sections: [
            {
                title: "CLIENT ACTIVITIES",
                items: [
                    {
                        title: "New Lead Assigned",
                        enabled: true,
                    },
                    {
                        title: "Follow-up Reminder",
                        enabled: true,
                    },
                ],
            },
            {
                title: "MEETINGS & UPDATES",
                items: [
                    {
                        title: "Site Visit Reminder",
                        enabled: true,
                    },
                    {
                        title: "Client Messages",
                        enabled: false,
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