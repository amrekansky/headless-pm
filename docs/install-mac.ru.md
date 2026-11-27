# Установка pm на Mac через Терминал

Пошагово, с нуля. Копируй команды отсюда: наведи на блок с кодом и нажми кнопку копирования справа.

В Терминале вводи только команду (то, что идет после знака `%`) и нажимай Enter.

## 1. Открой Терминал

Нажми `⌘ command` + `space`, набери `Terminal` и нажми Enter.

## 2. Проверь Node.js

```sh
node -v
npx --version
```

Видишь версии (Node 18 или новее) — все ок. Ошибка `command not found`? Скачай установщик LTS для macOS с [nodejs.org](https://nodejs.org), установи и открой новую вкладку Терминала (`⌘` + `T`).

## 3. Поставь Claude Code

Нужна macOS 13 или новее.

```sh
curl -fsSL https://claude.ai/install.sh | bash
```

Дождись строки `Installation complete!`, потом проверь:

```sh
claude --version
```

Если пишет `command not found: claude`, добавь путь и проверь еще раз:

```sh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
claude --version
```

## 4. Войди в аккаунт Claude

```sh
claude
```

1. Выбор оформления: нажми Enter.
2. `Select login method`: выбери `1. Claude account with subscription` и нажми Enter. Нужна подписка Pro или Max.
3. Откроется браузер: войди в Claude и нажми **Authorize**. Браузер не открылся? В Терминале нажми `c`, чтобы скопировать ссылку, и открой ее сам.
4. Вернись в Терминал и нажимай Enter, пока не появится поле ввода.
5. Набери `/exit` и нажми Enter — снова появится `%`.

## 5. Поставь pm

```sh
npx headless-pm install
```

Если спросит `Ok to proceed? (y)`, введи `y` и нажми Enter.

## 6. Создай папку проекта

```sh
mkdir -p ~/my-product && cd ~/my-product
```

## 7. Запусти и попроси

```sh
claude
```

На вопрос `Is this a project you created or one you trust?` по умолчанию выделено `No, exit`. Нажми стрелку вниз, выбери `Yes, I trust this folder` и нажми Enter.

Теперь пиши обычными словами:

```
pm, напиши PRD для оплаты по QR
```

Claude может спросить разрешение создать файл — подтверди. Если pm задаст вопросы — ответь.

## 8. Открой результат

Нажми `⌘` + `T` (новая вкладка) и введи:

```sh
open ~/my-product/.pm/artifacts
```

Откроется папка. Файл `.md` открой так: правый клик → **Open With** → **TextEdit**.

---

headless-pm бесплатный. Подписка Claude оплачивается отдельно.
