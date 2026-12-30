## Getting started

Yori is currently available as a private ChatGPT plugin.

Request a Yori account through the [Yori website](https://yori-prod-e70c6.web.app/).

### Set up Yori on a new ChatGPT account (preview)

The standard release ZIP references the original Yori app. This setup tool prepares a **Yori Cortex** ZIP using the app from your own account. Browser ZIP generation has been tested; installation in an independent ChatGPT account is awaiting confirmation.

1. In ChatGPT on the web, open **Plugins → Add → Add custom MCP server**. Name it **Yori**. Beside **Connection**, select **Server URL** and enter `https://yori-plugin-mcp-w55m4wy4oa-uc.a.run.app/mcp`.
2. Select **OAuth**, review the permissions, choose **Create as a plugin**, and sign in with your Yori credentials.
3. Open the resulting **Yori** entry with **Apps 1** and **Try in chat**. Use the personal plugin’s ZIP download/export action to save this connection’s archive. The setup tool needs that export from the same ChatGPT account.
4. Download [Yori Account Setup](https://github.com/deepakbr14/yori-chatgpt/releases/download/v1.1.64/Yori_Account_Setup.html) and open the HTML file in your browser. Choose the connection ZIP from step 3. Click **Prepare plugin**, then **Download Yori Cortex**. The file is processed locally.
5. In ChatGPT, choose **Plugins → Add → Upload plugin archive**. Select the newly downloaded **Yori_Cortex_1.1.64.zip**, then click **Add plugin**.
6. Open **Yori Cortex** and connect if prompted. Check that the entry lists the five Yori skills and your Yori app. Choose **Try in chat**, send **hi**, and check the chat activity for a successful `activate_normal_cortex` call.

For an existing personalized installation, prepare future updates with the same connection export. The standard release ZIP contains the original app reference.

## Updating Yori

For an existing installation linked to the original Yori app:

1. Download the latest plugin ZIP from [the latest release](https://github.com/deepakbr14/yori-chatgpt/releases/latest). Do not unzip it.
2. In ChatGPT, go to **Plugins → Personal → Yori**.
3. Click the three dots, select **Upload new version**, and choose the downloaded ZIP.
4. Open Yori's **Settings** and click **Refresh tools**.
5. Start a new chat and select **@Yori**.

Your account and memories are preserved when you update.

## Using Yori

Start a new ChatGPT conversation, select **@Yori**, and talk naturally.

If you would like ChatGPT to use Yori by default, go to **Settings → Personalization → Custom Instructions** and add:

**Always use the @Yori plugin unless I say otherwise.**

This helps ChatGPT use Yori across your conversations without having to manually select the plugin each time.

## Yori Viewer

Visit the [Yori Viewer](https://yori-prod-e70c6.web.app/viewer/) to explore your Cortex and its memories and connections. Sign in using your Yori account.
