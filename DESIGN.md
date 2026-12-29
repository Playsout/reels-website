# Eyeline Website - Brand Design Direction

Status: first web design pass implemented. Product output footage, the formal
Eyeline sub-brand lockup, Chinese homepage policy, installer URLs and final
legal copy remain subject to brand and product approval.

## 1. Brand Architecture

Eyeline is a new product under Playsout. The product keeps its own name,
audience and product story, while the website identity inherits the approved
Playsout master brand.

- Parent brand: Playsout.
- Product brand: Eyeline.
- Working endorsement: the official Playsout horizontal lockup is shown
  beside a separately typeset `Eyeline` product name.
- Do not draw, trace or improvise a combined Playsout + Eyeline lockup.
  Request an approved sub-brand asset before replacing the current typographic
  endorsement.
- The homepage is English only. Do not expose a Chinese homepage until the
  brand owner approves a language extension and CJK typeface.

## 2. Core Promise

The page still sells a finished outcome rather than a list of AI features.

Primary headline:

> From first idea to final cut.

Supporting line:

> Eyeline is a desktop AI video studio that turns a line, a link, or your footage into a finished video.

All claims, format names and numbers remain product copy candidates until
formally approved.

## 3. Design Concept

Name: **One eye, many cuts.**

The Playsout chameleon mark acts as the director's eye. Its shape never
changes; the material changes between contexts and formats. This gives
Eyeline its own product-native expression without inventing a parallel
colour or illustration system. The current first pass temporarily uses the
legacy `assets/banner.mp4` in the opening hero until the approved "director's
eye" film is ready.

The page uses one signature brand device and keeps the rest quiet:

- The existing `banner.mp4` in the opening hero, as a temporary asset.
- The six original demo videos remain in the format selector.
- Brushed aluminium beside the four-step workflow.
- Final chameleon skin in the closing call to action.

Do not reintroduce the old black "Cut Room" stage, stock-video tile walls,
fabricated editor chrome, CSS illustrations or decorative micro-labels.

## 4. Colour

| Token | Value | Use |
| --- | --- | --- |
| Anthracite | `#25282A` | Text, primary actions, footer and selected states |
| White | `#FFFFFF` | Formats section and high-contrast surfaces |
| Studio grey | `#D7D7D5` | Header, hero, work section, final CTA |
| Interface light grey | `#F2F2F0` | Menu hover and light interface states |
| Workflow grey | `#D5D5D3` | Approved "How it works" section background |
| Spectrum 01-20 | Approved palette | Only when a real format or content state needs colour |

Rules:

- Use Anthracite and White as the working contrast pair.
- Use one Spectrum colour at a time on a surface.
- Footage and approved 3D renders provide colour; interface chrome stays
  neutral.
- Do not add gradients, glow effects, decorative orbs or off-palette accent
  colours.

## 5. Typography

- Headlines: Playsout SemiBold, line-height around 0.95-1.02, slight negative
  tracking on large text.
- Body, buttons, navigation, captions and interface text: Red Hat Display.
- Use sentence case. Do not recreate the old numbered micro-labels, tiny
  all-caps metadata or decorative monospace.
- Keep body measures under roughly 70 characters.

Self-hosted files live under `assets/brand/`.

## 6. Shape And Components

- Buttons follow the approved app language: 52px capsule, label on the left
  and circular icon on the right. Compact header buttons are 44px.
- Small media frames use 8px radius. Download menus use approved concentric
  radii from 24 to 16px.
- Use neutral borders and flat surfaces rather than shadows.
- Use approved icons from `assets/brand/playsout-icons-sprite.svg`.
- Do not mix Lucide or another icon library into the page.

## 7. Homepage Structure

### Header

Official Playsout anthracite lockup, a divider and the Eyeline product name.
Desktop navigation: Formats, Workflow, Work. Compact screens use the approved
menu icon and a flat mobile navigation panel.

### Hero

The entire hero uses one continuous Studio Grey background. The legacy
`banner.mp4` is presented as a complete 16:9 media window with no surrounding
dark panel. Replace this temporary video with the planned "director's eye"
opening film when it is approved.

### Formats

Six plain text tabs in one rail. The active format updates:

1. Outcome headline and description
2. Example idea
3. Three deliverable facts
4. The existing demo video for that format

The format stage uses a fixed 16:10 player frame so switching formats does not
reflow the page. Portrait videos are centred inside the frame at their native
vertical proportion. Keep the approved Playsout play/pause icons and neutral
Anthracite controls; do not replace these videos with static brand renders.

Do not display six spectrum colours at once.

### Workflow

Four selectable text rows: Idea, Proposal, Production and Delivery. The active
row controls one detail block. The
second step confirms the generated storyboard, creative approach, script, shot
sequence and visual direction before production. The right column uses the approved
aluminium render. This replaces the old simulated editor with a brand-safe
editorial presentation until real Eyeline product captures are approved.

### Work

Three large motion previews: brand promo, social ad and data story. Existing
concept videos remain clearly labelled. Replace them with approved Eyeline
outputs before launch.

### Final CTA And Footer

The final download CTA is a compact, contained component rather than a
full-height band. It pairs a small official transparent chameleon-skin render
with the download actions on a continuous Studio Grey background. The footer
uses the official white Playsout lockup on Anthracite.

## 8. Motion

- No ambient stock-video loop in the hero.
- User-triggered tab and workflow changes use one short opacity/position
  transition.
- Showcase videos are muted loops and pause under `prefers-reduced-motion`.
- Do not re-time, distort or add effects to approved Playsout logo animation.

## 9. Pending Decisions And Assets

- Approved Eyeline sub-brand lockup and icon.
- Real Eyeline product captures and approved output footage.
- Formal approval for any Chinese homepage, plus approved CJK typography.
- Signed installer URLs.
- Counsel-reviewed legal copy.
- Deferred performance pass: responsive media variants, lazy loading and
  mobile section pacing.
