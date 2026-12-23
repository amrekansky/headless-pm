# Install pm on Windows

Step by step, from zero. Copy commands from this page: hover over a code block and click the copy button on the right.

You need Windows 10 (version 1809 or newer) or Windows 11. You do not need to run anything as Administrator.

## 1. Open PowerShell

Press the `Windows` key, type `PowerShell` and press Enter.

All commands below are for PowerShell. Type only the command and press Enter.

## 2. Check Node.js

```powershell
node -v
npx --version
```

If you see version numbers (Node 18 or newer), you are set. If you get `is not recognized`, download the LTS installer for Windows from [nodejs.org](https://nodejs.org), run it with the default options, then close PowerShell and open it again.

If `npx --version` says `running scripts is disabled on this system`, allow scripts for your user once and try again:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Answer `Y` when asked.

## 3. Install Claude Code

```powershell
irm https://claude.ai/install.ps1 | iex
```

When it finishes, close PowerShell, open it again and check:

```powershell
claude --version
```

If it says `claude is not recognized`, the install folder is not on your PATH yet. Follow [Fix your PATH](https://code.claude.com/docs/en/troubleshoot-install) in the Claude Code docs, then open a new PowerShell window.

[Git for Windows](https://git-scm.com/downloads/win) is optional. Without it, Claude runs commands through PowerShell, which is enough for pm.

## 4. Sign in to Claude

```powershell
claude
```

1. Theme: press Enter.
2. `Select login method`: choose `1. Claude account with subscription` and press Enter. You need a Pro or Max plan.
3. Your browser opens: sign in to Claude and click **Authorize**. Browser didn't open? Press `c` in PowerShell to copy the link and open it yourself.
4. Back in PowerShell, press Enter until you see the input box.
5. Type `/exit` and press Enter.

## 5. Install pm

```powershell
npx headless-pm install
```

If it asks `Ok to proceed? (y)`, type `y` and press Enter. You should see `claude ✓` in the `Detected CLIs` line. If you see `claude —`, Claude Code is not on your PATH: go back to step 3.

## 6. Create a project folder

```powershell
mkdir $HOME\my-product; cd $HOME\my-product
```

## 7. Start and ask

```powershell
claude
```

When asked `Is this a project you created or one you trust?`, the default is `No, exit`. Press the down arrow, choose `Yes, I trust this folder` and press Enter.

Now write in plain words:

```
pm, write a PRD for QR code payments
```

Claude may ask permission to create a file: allow it. If pm asks questions, answer them.

## 8. Open the result

Open a new PowerShell window and type:

```powershell
explorer $HOME\my-product\.pm\artifacts
```

The folder opens. To read a `.md` file: right-click → **Open with** → **Notepad**.

## Update later

```powershell
npx headless-pm update
```

Your own files, learned playbooks and style are kept.

---

headless-pm is free. Your Claude plan is billed separately by Anthropic.
