# Install pm on Windows

Step by step, from zero. Copy commands from this page: hover over a code block and click the copy button on the right.

You need Windows 10 (version 1809 or newer) or Windows 11. You do not need to run anything as Administrator.

## 1. Open PowerShell

Press the `Windows` key, type `PowerShell` and press Enter.

All commands below are for PowerShell. Type only the command and press Enter.

## 2. Install Claude Code

```powershell
irm https://claude.ai/install.ps1 | iex
```

When it finishes, close PowerShell, open it again and check:

```powershell
claude --version
```

If it says `claude is not recognized`, the install folder is not on your PATH yet. Follow [Fix your PATH](https://code.claude.com/docs/en/troubleshoot-install) in the Claude Code docs, then open a new PowerShell window.

[Git for Windows](https://git-scm.com/downloads/win) is optional. Without it, Claude runs commands through PowerShell, which is enough for pm.

## 3. Sign in to Claude

```powershell
claude
```

1. Theme: press Enter.
2. `Select login method`: choose `1. Claude account with subscription` and press Enter. You need a Pro or Max plan.
3. Your browser opens: sign in to Claude and click **Authorize**. Browser didn't open? Press `c` in PowerShell to copy the link and open it yourself.
4. Back in PowerShell, press Enter until you see the input box.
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

```powershell
mkdir $HOME\my-product; cd $HOME\my-product
```

## 6. Start and ask

```powershell
claude
```

When asked `Is this a project you created or one you trust?`, the default is `No, exit`. Press the down arrow, choose `Yes, I trust this folder` and press Enter.

Now write in plain words:

```
pm, write a PRD for QR code payments
```

Claude may ask permission to create a file: allow it. If pm asks questions, answer them.

## 7. Open the result

Open a new PowerShell window and type:

```powershell
explorer $HOME\my-product\.pm\artifacts
```

The folder opens. To read a `.md` file: right-click → **Open with** → **Notepad**.

## Update later

Start `claude` and paste the same install text again. Your learned playbooks and style live in `~/.headless/pm/` and are kept.

---

headless-pm is free. Your Claude plan is billed separately by Anthropic.
