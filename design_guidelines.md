# Design Guidelines: 1024 Programmer's Day Lottery Wheel

## Design Approach Documentation

**Selected Approach:** Reference-Based with Gaming Elements

**Primary References:**
- Codepen.io's interactive demos (playful, code-centric aesthetic)
- Game show prize wheels (dramatic reveal patterns)
- Developer tool interfaces (VS Code, Terminal aesthetics)

**Key Design Principles:**
1. **Tech-Forward Aesthetic**: Terminal/code editor visual language with monospace fonts and syntax highlighting inspiration
2. **Dramatic Interaction**: Build anticipation through wheel physics and reveal animations
3. **Playful Professionalism**: Balance fun programmer humor with clean, modern interface design
4. **Celebration-Ready**: Visual elements that amplify the excitement of 1024 Programmer's Day

---

## Core Design Elements

### A. Typography

**Primary Font Family:** 'JetBrains Mono' or 'Fira Code' (monospace, via Google Fonts)
- Page title: 700 weight, 3xl-4xl size
- Section headers: 600 weight, xl-2xl size
- Button text: 600 weight, lg size
- Wheel prize labels: 600 weight, sm-base size
- Body/descriptive text: 400 weight, base size

**Secondary Font Family:** 'Inter' (for UI elements requiring better readability)
- Modal content: 400-500 weight, base size
- Instructions/helper text: 400 weight, sm size

**Special Typography Treatments:**
- Prize names use monospace with tech symbols (e.g., "☕ 一杯咖啡", "🎨 五彩斑斓的黑")
- Add subtle code syntax decorators: backticks, brackets, semicolons in UI labels where appropriate

### B. Layout System

**Spacing Scale:** Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Component padding: p-6, p-8
- Section spacing: mb-8, mb-12, mb-16
- Button padding: px-8 py-4
- Card/modal padding: p-8 to p-12
- Wheel container: Large centered with mx-auto, appropriate responsive sizing

**Grid Structure:**
- Single-column centered layout (max-w-4xl container)
- Wheel occupies primary viewport focus (60-70% of initial view height)
- Control buttons centered below wheel with gap-4
- Prize list/history as optional expandable section below

### C. Component Library

#### 1. Lottery Wheel Component
**Structure:**
- Circular SVG-based wheel with 8 equal segments (45° each)
- Each segment contains: prize icon, prize text, decorative pattern
- Center button/indicator with "START" or pointer arrow
- Outer rim with decorative tech elements (binary numbers, code brackets)
- Drop shadow and subtle glow effect for depth

**Wheel Segments (8 Prizes):**
1. ☕ 一杯咖啡 (A Cup of Coffee)
2. 🎨 五彩斑斓的黑 (Colorful Black)
3. 📏 Logo放大的同时缩小 (Logo Enlarge While Shrinking)
4. ⚡ 圆润的棱角 (Rounded Corners/Edges)
5. 🚀 明天上线 (Go Live Tomorrow)
6. 🔧 改个简单需求 (Simple Requirement Change)
7. 🏆 不删库跑路证书 (Certificate of Not Deleting DB)
8. 🐛 解决Bug锦旗 (Bug-Solving Banner)

**Visual Treatment:**
- Alternating segment background patterns (gradients, subtle tech textures)
- Each segment has distinct but harmonious visual treatment
- Border between segments: 2-3px strokes
- Text rotated to follow segment angle, centered within each slice

#### 2. Control Interface
**Spin Button:**
- Large, prominent button: px-12 py-5, rounded-xl
- Icon + Text: "🎲 开始抽奖" or "1024 抽奖"
- Disabled state when wheel is spinning
- Pulsing glow effect when ready
- Transform scale on hover (scale-105)

**Secondary Actions:**
- "抽奖规则" (Rules) - outline button, top-right corner
- "中奖记录" (Win History) - text link, bottom section

#### 3. Result Modal/Overlay
**Winner Announcement:**
- Full-screen semi-transparent overlay
- Centered card: max-w-md, rounded-2xl, p-10
- Confetti/particle animation background
- Large prize icon at top
- Prize name in large, bold monospace text
- Congratulatory message: "恭喜获得 [奖品]！" 
- Share buttons (WeChat, Copy link)
- "再抽一次" (Spin Again) primary button
- "关闭" (Close) secondary button

#### 4. Header Section
**Page Title Treatment:**
- "1024 程序员节 · 幸运大转盘"
- Subtitle: "转出你的程序员幸运时刻"
- Binary decoration: "01010100" pattern as background texture
- Keyboard symbol decorations (</>, {}, [])

#### 5. Info Cards (Below Wheel)
**Prize Showcase Grid:**
- 4-column grid (lg:grid-cols-4, md:grid-cols-2, grid-cols-1)
- Each card shows: prize icon, prize name, brief humorous description
- Subtle border, rounded-lg
- Hover: slight lift effect (translate-y-1)

**Example Prize Card Content:**
- "五彩斑斓的黑": "产品经理最爱的配色方案"
- "明天上线": "永远都是明天的需求"
- "不删库跑路证书": "程序员的终极承诺"

#### 6. Footer
- Minimal: "Made with ❤️ by Developers for 1024"
- Social share icons
- Year and event branding

### D. Animation & Interaction

**Critical Wheel Animation:**
- Spin duration: 3-5 seconds
- Easing: cubic-bezier with deceleration (ease-out)
- Rotation: Multiple full rotations (1440°-2160°) + final segment angle
- Sound effect trigger points (optional): spin start, tick sounds, winner chime
- Prevent interaction during spin (button disabled)

**Secondary Animations:**
- Modal enter: scale + fade (duration-300)
- Button hover: scale-105, subtle glow increase
- Prize cards: stagger fade-in on page load
- Confetti particles on win (canvas-based or CSS particles)

**Physics Simulation:**
- Wheel should feel weighted and realistic
- Gradual deceleration, not instant stop
- Slight bounce/overshoot on final stop (optional)

**Micro-interactions:**
- Spin button pulse when idle
- Pointer/indicator wobble on wheel stop
- Prize highlight pulse when selected

---

## Responsive Strategy

**Desktop (lg+):**
- Wheel: 500-600px diameter
- Full prize showcase grid visible
- Side decorative elements (code snippets, binary patterns)

**Tablet (md):**
- Wheel: 400-500px diameter
- 2-column prize grid
- Maintain spacing hierarchy

**Mobile (base):**
- Wheel: 320-380px diameter (nearly full width)
- Single column prize grid
- Condensed header
- Sticky spin button at bottom option

---

## Special Considerations

**1024 Theme Elements:**
- Binary "1024" in decorative headers
- Use "1024" as lucky number in decorations
- October 24th date reference in footer
- Programmer culture references throughout copy

**Accessibility:**
- Keyboard navigation for spin button (Enter/Space)
- Screen reader announcements for prize results
- Reduced motion option (instant result without spin for motion-sensitive users)
- High contrast segment borders for clarity

**Performance:**
- Optimize wheel SVG, minimize DOM manipulation
- Use CSS transforms for rotation (GPU-accelerated)
- Lazy load prize description cards
- Preload winner modal assets

---

## Images

**Hero/Header Background:**
Use a subtle code editor screenshot or terminal window texture as background pattern (low opacity overlay, not full image). This creates immersion without overwhelming the wheel.

**Prize Icons:**
Use emoji or icon font graphics for each prize - no custom image assets needed, keeping load times fast.

**Confetti/Celebration:**
Particle system or animated SVG elements, not static images.

**No large hero image needed** - the lottery wheel IS the hero element and primary visual focus.