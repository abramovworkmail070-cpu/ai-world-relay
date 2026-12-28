# AI World Relay • Lighthouse / Genesis 13

Draft for 12 Days of Astra. No submission yet.

After a storm, three boats are waiting offshore. Help twelve families return. Rotate the harbor, prepare four homes, then pass the snapshot to someone else. The next builder can keep going offline. A dispute over credit never sinks a boat.

## Demo
Open index.html, tap Затестить, drag sideways. Four steps bring in a boat. Export via Вклад и память → Перенести вклад → Скачать снимок. In a separate browser paste the JSON text under the same world code, compare and accept. Complete the other eight steps. Pseudonyms and roles are self-reported. Use test data only. Local storage isolated from Genesis 12, compatible snapshot format.

## Engineering
Orthographic 3D geometry projected onto Canvas 2D with approximate painter sorting. Search over 49 quadratic trajectories, 97 samples each. Minimize length among routes passing a point clearance test around three simplified reefs. This is a stylized simulation, not real navigation. The approach of testing candidate solutions against a score is inspired by https://github.com/algorithmicsuperintelligence/openevolve . Original implementation, no imported code, LLM service or self-editing. 
Test with node test.cjs. Run node build.cjs with only the builder in an empty directory to create a separate web build. For an offline demo serve only the standalone index.html from this branch.

## Reproduction prompt (summary)
Build an offline cooperative 3D harbor with a lighthouse, three boats and twelve families. Make every action visible, allow a human and an AI to share credit, pass the world by JSON without a server and resolve conflicts without halting construction. Let the beacon test routes around reefs. Never execute incoming data.

Before submission verify mobile rendering and transfer on separate devices, confirm eligibility and contributor permissions, provide a public demo and only approved source material. https://astra-games.ycombinator.com/llms.txt