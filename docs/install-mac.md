# Install pm on a Mac

Step by step, from zero. Copy commands from this page: hover over a code block and click the copy button on the right.

In Terminal, type only the command and press Enter.

## 1. Open Terminal

Press `⌘ command` + `space`, type `Terminal` and press Enter.

## 2. Install Claude Code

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

## 3. Sign in to Claude

```sh
claude
```

1. Theme: press Enter.
2. `Select login method`: choose `1. Claude account with subscription` and press Enter. You need a Pro or Max plan.
3. Your browser opens: sign in to Claude and click **Authorize**. Browser didn't open? Press `c` in Terminal to copy the link and open it yourself.
4. Back in Terminal, press Enter until you see the input box.
5. Keep Claude open for the next step.

## 4. Install pm

Still in Claude (start it with `claude` if you closed it), paste the text below. If Claude asks whether you trust this folder, choose `Yes`.

```
Install the pm skill from https://github.com/amrekansky/headless-pm:
download the repo and copy its skills/pm folder into ~/.claude/skills/pm.
Replace an older copy if there is one.
```

Claude may ask permission to run commands: allow them. When it says the skill is installed, type `/exit` and press Enter.

## 5. Create a project folder

```sh
mkdir -p ~/my-product && cd ~/my-product
```

## 6. Start and ask

```sh
claude
```

When asked `Is this a project you created or one you trust?`, the default is `No, exit`. Press the down arrow, choose `Yes, I trust this folder` and press Enter.

Now write in plain words:

```
pm, write a PRD for QR code payments
```

Claude may ask permission to create a file: allow it. If pm asks questions, answer them.

## 7. Open the result

Press `⌘` + `T` (new tab) and type:

```sh
open ~/my-product/.pm/artifacts
```

The folder opens. To read a `.md` file: right-click → **Open With** → **TextEdit**.

## Update later

Start `claude` and paste the same install text again. Your learned playbooks and style live in `~/.headless/pm/` and are kept.

---

headless-pm is free. Your Claude plan is billed separately by Anthropic.
