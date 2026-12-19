> **Архив: репозиторий перенесён.** Комплект «Практикум разработки» теперь — папка [`stages/stage-4-code`](https://github.com/apolenkov/ai-pdlc-learning-site/tree/main/stages/stage-4-code) репозитория курса [ai-pdlc-learning-site](https://github.com/apolenkov/ai-pdlc-learning-site). Здесь правки больше не принимаются.
>
> История сохранена целиком: коммиты в новом репозитории те же, с теми же хэшами, поэтому адреса вида `…/tree/<хэш>` и команды из гайдов работают. Как получить комплект отдельным репозиторием (GitHub или GitLab), не делая fork всего репозитория курса, — в [инструкции](https://github.com/apolenkov/ai-pdlc-learning-site/blob/main/stages/README.md#получите-комплект-отдельным-репозиторием).
>
> Здесь остаётся только архив без отдельных веток и релизов.
>
> **Archived: this repository moved.** The kit "Development practice" is now the folder [`stages/stage-4-code`](https://github.com/apolenkov/ai-pdlc-learning-site/tree/main/stages/stage-4-code) of the course repository [ai-pdlc-learning-site](https://github.com/apolenkov/ai-pdlc-learning-site). Changes are no longer accepted here. The history is kept as it was: the commits in the new repository are the same, with the same hashes. To use the kit as a repository of its own without forking the whole course repository, see the [instructions](https://github.com/apolenkov/ai-pdlc-learning-site/blob/main/stages/README.md#получите-комплект-отдельным-репозиторием). Nothing but this archive stays here: no extra branches or releases.

# Практикум разработки: кредитный калькулятор по требованиям из OpenSpec Store

[![CI](https://github.com/apolenkov/ai-pdlc-learning-stage-4-code/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/apolenkov/ai-pdlc-learning-stage-4-code/actions/workflows/ci.yml)

Сервисный репозиторий курса [AI PDLC Learning](https://apolenkov.github.io/ai-pdlc-learning-site/): код и тесты кредитного калькулятора. Требования к нему хранятся отдельно, в OpenSpec Store соседнего репозитория [`ai-pdlc-learning-stage-4-requirements`](https://github.com/apolenkov/ai-pdlc-learning-stage-4-requirements). Здесь разработчик реализует принятый Change и подтверждает результат проверками.

> **In English.** A teaching template from the AI PDLC Learning course: a small TypeScript and Vite loan calculator whose requirements live in a separate OpenSpec store. This repository holds only the code, the tests and the CI gate; course participants implement an accepted change here. Worth a look: an annuity formula built on `expm1` and `log1p`, checked against independently computed reference values and fast-check properties; form tests on the real page; a Content Security Policy that blocks network access in the built page, confirmed by a Playwright test in real Chrome; one `check:code` gate shared by CI and the pre-push hook. Design decisions are in [DESIGN.en.md](DESIGN.en.md); the Russian original is [DESIGN.md](DESIGN.md).

![Три состояния калькулятора: расчет по примеру спецификации, ошибка у стертой ставки, расчет под 0 %](docs/media/demo.gif)

## Оглавление

- [Быстрый старт](docs/readme/01-quick-start.md)
- [Что посмотреть в коде](docs/readme/02-code-tour.md)
- [Известное поведение исходной версии](docs/readme/03-known-behavior.md)
- [Как сделан проект](docs/readme/04-how-built.md)
- [Как пройти практикум](docs/readme/05-course-steps.md)
- [Границы репозиториев](docs/readme/06-repo-boundaries.md)
- [Чистый старт: практикум разработки](docs/readme/07-clean-start.md)
- [Перед Apply](docs/readme/08-before-apply.md)
