# Product Requirements, Pages & Transition Spec

## 1. Core UX Formula
`Vague heaviness or overwhelm` -> `Low-friction check-in` -> `Exact psychological naming + peer normalization stat` -> `Obvious, doable next step` -> `Personal archive / clarity`

## 2. Page-by-Page Breakdown & Transitions

### Page 1: Start / Entry Screen
- **Visual:** Misty sky-blue forest (ruins atmosphere) built as 2.5D layered PNGs with a single `Enter` button.
- **Transition → Page 2:** Clicking `Enter` triggers a **2.5D Z-axis forest zoom-in**. Front layers scale up rapidly, split outward, and fade; mid layers sharpen as fog/blur lifts.

### Page 2: Daily Check-in ("So, how was your day?")
- **Visual:**
  - Left side: One large tree with leaves gently swaying in the wind.
  - Hanging/placed on the tree: Open books, closed books, and apples subtly wiggling.
  - Entry box: **Square shape** with a real paper PNG background for the user's text input + `Done` button.
  - Bottom corner: **Feather PNG** button for `History`.
- **Transition → Page 3:**
  1. User submits text -> Square paper plays a **crumple-and-unfold PNG sequence** (`paper_01.png` ~ `paper_06.png`). *(TBD: Decide what exact visual/state the unfolded paper transforms into next.)*
  2. One of the books on the tree is selected, detaches, and **floats up to the upper-center** of the screen.

### Page 3: Recommended Article List ("Here is few articles I found for you")
- **Visual:**
  - Selected book floats in the upper-center with a **circular halo** behind it.
  - Horizontal article cards (`Heart` to relate, `Bookmark` to save, `+` for detail pop-up).
  - Below: *"This is me"* confirmation button, *"I want to add more / clear this concept"* button, and expandable text input.
- **Transition → Page 4 (on "This is me" confirm):**
  - **Book page-turn motion** (can be a PNG frame sequence rather than real 3D mesh rigging).
  - The book **zooms in to 1.4x scale**.
  - The circular **halo behind it slowly expands**, fading out from the **inside first**, and transforms into an **irregular orbiting dotted circle**.

### Page 4: Psychological Naming, Studies & Actions ("Your responses leads to...")
- **Visual:** Psychological concept name + plain-language reasoning, supporting studies list, Demo Stats chart/callout, list of practical actions/mindset shifts with tap-to-highlight/remember feature, and a `Save` button.

### Page 5: Demo Stats Callout (Component or Modal)
- **Visual:** Simple pie chart / visual stat (e.g., *"25% of 13–18 yo girls also struggle with..."*) mapped to demographic context.

### Page 6: History & Archive (Opened via Feather Icon)
- **Articles Tab:** Saved/liked articles organized by topic, `...` menu for personal notes/reflections, `+` to re-read detail.
- **Memories Tab:** Chronological saved interactions + `Highlights` section for remembered phrases.
