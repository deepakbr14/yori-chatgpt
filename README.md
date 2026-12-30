## Getting started

Yori is currently available as a private ChatGPT plugin.

Request a Yori account through the [Yori website](https://yori-prod-e70c6.web.app/).

**First-time setup on ChatGPT web:** The release ZIP contains five skills and references an existing Yori app. Importing it does not grant access to that app. In independent Free and paid account tests, the plugin page loaded but **Connect** showed “Couldn’t load plugin details.” The paid account never reached Yori sign-in. Reinstalling this ZIP is not a verified fix.

If your ChatGPT account offers **Plugins → Add ▾ → Add custom MCP server**, you can test a direct connection. Enter **Yori** as the name, paste the server URL below, and select **OAuth**. Review the permissions and select **Create as a plugin**. Sign in with your Yori account when prompted.

`https://yori-plugin-mcp-w55m4wy4oa-uc.a.run.app/mcp`

Open the resulting entry, choose **Try in chat**, and send **hi**. A successful `activate_normal_cortex` call in chat activity verifies access to your Cortex. This creates a separate connection. The five packaged skills still need to be installed on that entry; complete first-time web setup remains unverified.

## Updating Yori

If you already have Yori installed:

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
