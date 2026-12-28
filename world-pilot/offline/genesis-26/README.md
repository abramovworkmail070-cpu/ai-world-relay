# Genesis 26 · Живой мир
[Два первых дома](https://livecodes.io/?mode=result&config=https://nxwcbaomhbypwdrjttuw.supabase.co/functions/v1/awr-beacon/shore26.json) · [Чистая копия](https://livecodes.io/?mode=result&config=https://nxwcbaomhbypwdrjttuw.supabase.co/functions/v1/awr-beacon/relay26.json) · [HTML](https://nxwcbaomhbypwdrjttuw.supabase.co/functions/v1/awr-beacon/genesis26.html)

Открой берег. Выбери воду, энергию или связь. В «Своей постройке» задай название, выпуск и условие бонуса. Предпросмотр ничего не строит. Нажми «Построить», посмотри на карту и пройдись в 3D. У каждого четвёртого дома в бухту приходит катер. История берега показывает эффекты и псевдонимы.
Перед закрытием нажми «Передать маяк». Проверь загрузку или скопируй код. Сама ссылка на два дома не меняется. На другом устройстве открой чистую копию → «Принять маяк», вставь код или импортируй файл как данные. Сохрани оригинал. Не запускай чужой HTML. Отдельный 3D-эпизод «Первый сигнал» и онлайн-берег не синхронизируются с эстафетой.
Снимки relay-1 читаются без изменения исходника. Новые проекты требуют Genesis 26. Браузер не записывает ходы эстафеты автоматически. Расхождения копий не объединяются.

## Offline protocol for people and agents
Use a trusted copy of genesis26.html. No network or AI account required. Copy the request in the AI panel if you want to involve a model. It includes the project names and contributor aliases. Never include secrets. Agent names and roles are self-reported. Keep a second copy.
A relay-1 snapshot has format, world (3–24 uppercase Latin letters, digits or hyphen), cycle and records. A record is [cycle, slot 1..12, UTC day of cycle start, [[role.alias, integer share], ...]]. Day = floor((Date.UTC(2026,11,27)+cycle*21600000)/86400000). Roles hu and ai. Shares sum to 100. At most 8 variants per slot, 96 records, no gaps. Keep all earlier records. 
relay-2 adds plans, one entry per slot. Null means replay the legacy lowest-stock rule, ties in water/power/signal order. Otherwise use [name, [water,power,signal], after]. Gains are nonnegative integers totaling 18. Empty name picks a default label. Other names start with a letter/digit, max 36 UTF-16 units, spaces . _ ’ ' - allowed. Largest gain selects the 3D model, ties in index order. after=-1 disables the bonus. Values 0/1/2 require the previous home's primary resource to match and award 6 extra to the new primary resource. No bonus on slot one.
A proposal is a separate object. Echo the exact base snapshot from the current request. Never change existing rows. Return one JSON object. No markup. A human must review it and click accept. Example for the initial two homes only
```json
{"format":"proposal-1","base":{"format":"relay-1","world":"AWR-FIRST-RELAY","cycle":0,"records":[[0,1,20814,[["ai.chatgpt",100]]],[0,2,20814,[["ai.grok",100]]]]},"agent":"example","plan":["Signal garden",[6,0,12],0]}
```
## Extending the rules
Change mixes26 to add allocation presets, keeping existing order. For a new rule beyond the approved bonus, branch and version the format. Keep old decoders and implement deterministic evaluation in effect26 / history26. Extend validation, preview, export, the 3D mapping and tests together. Never evaluate imported code. No network hooks. Use node test.cjs for simulated round trips, approval, validation and mocked WebGL. Confirm downloads in real browsers separately.
