const en = (text) => ({ en: text });

/** What the plugin's page says about the InternetData account. Harness words the rest itself. */
export const COPY = {
    title: en('InternetData account'),
    connect: en('Connect InternetData'),
    activation: {
        title: en('Connect your InternetData account'),
        body: en('The InternetData plugin is on. Connect your account to use it in conversations. A free one needs no card.'),
    },
    detail: {
        disconnected: en('Connect your InternetData account to look up IP addresses, domains and ASNs from a conversation.'),
        waitingBrowser: en('InternetData is open in your browser. Pick an API key and approve there, then come back here.'),
        authorizing: en('Finishing the sign-in with InternetData.'),
        connecting: en('Connecting to InternetData.'),
        connected: en('Ask about any IP address, domain or AS in a conversation.'),
        rejected: en('InternetData no longer accepts this sign-in. Connect again.'),
        scope: en('This sign-in lacks a permission. Connect again and approve it in InternetData.'),
    },
    signOut: {
        title: en('Sign out of InternetData?'),
        body: en('This removes the sign-in from this computer. To end its access too, remove it under Connected applications at'
            + ' app.internetdata.io/settings/account/sessions.'),
    },
    notice: {
        connected: en('InternetData is connected.'),
        signedOut: en('Signed out of InternetData.'),
    },
};
