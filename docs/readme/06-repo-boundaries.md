# Границы репозиториев

Приложение и runtime-тесты находятся здесь, а принятые требования и tasks — в соседнем personal meta через Store `sdd-credit-calculator-product-meta`. Старый planning R3 сюда не мигрируется и не копируется.

Исходный сервисный baseline сохранён в Git-истории из [`ai-pdlc-learning-stage-3`](https://github.com/apolenkov/ai-pdlc-learning-stage-3) на SHA `0e9d67e826acf5f95087be9a5a83ade23421e9b0`. Действующая точка старта R4 — отдельный `SERVICE_SHA`, который сообщает организатор.

| Артефакт                      | Где изменяется                   |
| ----------------------------- | -------------------------------- |
| Requirements, Changes и tasks | personal product-meta Store      |
| `src`, runtime-тесты и сборка | этот сервисный checkout          |
| `.workspace` в meta           | нигде: только read-only контекст |

В `openspec/` сервиса есть только [config.yaml](../../openspec/config.yaml). Каталог `.agents/skills` — универсальные инструкции OpenSpec (их автоматически читают Kilo и другие стандартные агенты; команд `/opsx` с OpenSpec 2.0 нет); каталог не содержит и не дублирует продуктовые требования.
