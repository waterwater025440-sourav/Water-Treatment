# Netlify Hosting & Form Setup (Water and Water)

Your website's inquiry form (`name="water-inquiry"`) is pre-configured for **Netlify Forms** (`data-netlify="true"` with a spam honeypot and AJAX submission).

## 1. Deploy to Netlify (Free Tier)
1. Go to [app.netlify.com](https://app.netlify.com) and sign in / create a free account.
2. Click **Add new site → Deploy manually**.
3. Drag and drop the `Water Treatment` folder (containing `index.html`, `styles.css`, `script.js`, and `assets/`).
4. Netlify automatically detects the `water-inquiry` form during deployment.

*(Alternatively, connect a GitHub repository so future photo/text updates deploy automatically on every push.)*

## 2. Send Form Alerts to `water.water.025440@gmail.com`
1. Open your site in the Netlify dashboard.
2. Go to **Project configuration → Notifications → Emails and webhooks → Form submission notifications**.
3. Click **Add notification → Email notification**.
4. Choose:
   - **Event to listen for:** `New form submission`
   - **Email to notify:** `water.water.025440@gmail.com`
   - **Form:** `water-inquiry` (or `Any form`)
5. Save — every new website inquiry will now appear in your Netlify **Forms** tab **and** arrive in `water.water.025440@gmail.com`.

## 3. Local Preview Note
When opening `index.html` directly from your computer (`file://` or `localhost`), Netlify's backend isn't running, so the form automatically switches to **Local Preview** mode and shows your one-click **WhatsApp**, **Open Email Draft**, and **Copy Message** buttons instead.
