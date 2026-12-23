# Install pm on a Mac

Step by step, from zero. Copy commands from this page: hover over a code block and click the copy button on the right.

In Terminal, type only the command and press Enter.

## 1. Open Terminal

Press `⌘ command` + `space`, type `Terminal` and press Enter.

## 2. Check Node.js

```sh
node -v
npx --version
```

If you see version numbers (Node 18 or newer), you are set. If you get `command not found`, download the LTS installer for macOS from [nodejs.org](https://nodejs.org), run it, then open a new Terminal tab (`⌘` + `T`).

## 3. Install Claude Code

You need macOS 13 or newer.

```sh
curl -fsSL https://claude.ai/install.sh | bash
```

Wait for `Installation complete!`, then check:

```sh
claude --version
```

If it says `command not found: claude`, add it to your PATH and check again:

```sh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
claude --version
```

## 4. Sign in to Claude

```sh
claude
```

1. Theme: press Enter.
2. `Select login method`: choose `1. Claude account with subscription` and press Enter. You need a Pro or Max plan.
3. Your browser opens: sign in to Claude and click **Authorize**. Browser didn't open? Press `c` in Terminal to copy the link and open it yourself.
4. Back in Terminal, press Enter until you see the input box.
5. Type `/exit` and press Enter.

## 5. Install pm

```sh
npx headless-pm install
```

If it asks `Ok to proceed? (y)`, type `y` and press Enter. You should see `claude ✓` in the `Detected CLIs` line.

## 6. Create a project folder

```sh
mkdir -p ~/my-product && cd ~/my-product
```

## 7. Start and ask

```sh
claude
```

When asked `Is this a project you created or one you trust?`, the default is `No, exit`. Press the down arrow, choose `Yes, I trust this folder` and press Enter.

Now write in plain words:

```
pm, write a PRD for QR code payments
```

Claude may ask permission to create a file: allow it. If pm asks questions, answer them.

## 8. Open the result

Press `⌘` + `T` (new tab) and type:

```sh
open ~/my-product/.pm/artifacts
```

The folder opens. To read a `.md` file: right-click → **Open With** → **TextEdit**.

## Update later

```sh
npx headless-pm update
```

Your own files, learned playbooks and style are kept.

---

headless-pm is free. Your Claude plan is billed separately by Anthropic.
