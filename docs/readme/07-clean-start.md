# Чистый старт: практикум разработки

Полный `setup-analysis-workspace` из репозитория требований уже подготовил рядом чистый checkout `ai-pdlc-learning-stage-4-code` на точном `SERVICE_SHA`. Это основной путь: повторно клонировать сервис не нужно. Если папки действительно нет, используйте только recovery из [передачи разработчику](../../docs/developer-handoff.md); существующую папку не заменяйте и не переключайте.

В этой инструкции `PLANNING_SHA` — полный SHA принятого итогового состояния R4 в `ai-pdlc-learning-stage-4-requirements`. Это не исходный SHA R3, записанный как provenance, и не `IMPORT_BASE_SHA`, с которого начинался анализ. Организатор также передаёт полный `SERVICE_SHA`, имя принятого Change и пути к обоим соседним checkout. Store должен быть зарегистрирован заранее.

Из корня требований проверьте оба точных SHA и чистоту, затем создайте личную ветку кода от `SERVICE_SHA`. Точные fail-closed команды и recovery приведены в [инструкции разработчика](../../docs/developer-handoff.md). Пользователь явно называет оба разрешённых root; текущая сессия должна иметь доступ к ним и прочитать оба `AGENTS.md`. Store pointer сам по себе не предоставляет файловые права.

После создания ветки проверьте неявный Store pointer из корня сервиса:

```bash
npm exec openspec -- list --json
npm exec openspec -- status --change "$CHANGE" --json
npm run check:code
npm run check:store
```

Обе OpenSpec-команды выполняются без `--store` и должны вернуть `root.source = declared`, `root.store_id = sdd-credit-calculator-product-meta` и один и тот же ожидаемый root. Число Changes, требований, сценариев и tasks берётся из принятого planning, а не из этого шаблона.

`npm run check:code` — автономный gate: типы, runtime- и repository-contract тесты, privacy и build. Его запускают pre-push и [CI](../../.github/workflows/ci.yml) на каждом pull request и на `main`. Он проверяет форму config-only pointer, но не доступность machine-local Store. `npm run check:store` запускает implicit `list` и `status --all` и требует уже зарегистрированный Store. Полная локальная проверка `npm run check` объединяет оба gate.
