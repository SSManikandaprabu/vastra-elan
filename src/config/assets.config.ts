export type AssetRole =
  | "hero-background"
  | "portrait-panel"
  | "collection"
  | "defy-eye-macro"
  | "textile-macro"
  | "runway"
  | "lookbook-still"
  | "ink-brush-mask"
  | "spare";

export type AssetOrientation = "landscape" | "portrait" | "square";

export interface MediaAsset {
  id: string;
  path: string;
  webmPath?: string;
  webpPath?: string;
  avifPath?: string;
  poster?: string;
  role: AssetRole;
  orientation: AssetOrientation;
  alt: string;
  width: number;
  height: number;
  originalFilename: string;
  isPlaceholder?: boolean;
  todo?: string;
}

export const ASSETS: Record<string, MediaAsset> = {
  hero: {
    id: "hero",
    path: "/assets/hero.mp4",
    webmPath: "/assets/hero.webm",
    poster: "/assets/hero-poster.jpg",
    role: "hero-background",
    orientation: "landscape",
    alt: "Silhouette of a woman draped in a black handloom saree walking through a brutalist concrete hall pierced by a diagonal shaft of sunlight",
    width: 1280,
    height: 720,
    originalFilename: "Figure_walking_in_concrete_hall_c516e68a.mp4",
  },
  portrait: {
    id: "portrait",
    path: "/assets/portrait.mp4",
    webmPath: "/assets/portrait.webm",
    poster: "/assets/portrait-poster.jpg",
    role: "portrait-panel",
    orientation: "landscape",
    alt: "Close editorial portrait of an Indian woman in a black silk and gold zari saree turning slowly toward the camera",
    width: 1280,
    height: 720,
    originalFilename: "Model_turns_head_slowly_ea5f62d7.mp4",
  },
  collection: {
    id: "collection",
    path: "/assets/collection.mp4",
    webmPath: "/assets/collection.webm",
    poster: "/assets/collection-poster.jpg",
    role: "collection",
    orientation: "landscape",
    alt: "Woman in a charcoal handwoven saree with antique gold zari border standing beneath a scalloped stone arch",
    width: 1280,
    height: 720,
    originalFilename: "Fashion_models_in_concrete_setting_b38fb7a5.mp4",
  },
  sareeJacket: {
    id: "saree-jacket",
    path: "/assets/saree-jacket.mp4",
    webmPath: "/assets/saree-jacket.webm",
    poster: "/assets/saree-jacket-poster.jpg",
    role: "collection",
    orientation: "landscape",
    alt: "Model walking across a sunlit bone plaster gallery in a tailored ivory saree-jacket",
    width: 1280,
    height: 720,
    originalFilename: "Model_walking_in_saree_jacket_159c4566.mp4",
  },
  defyEye: {
    id: "defy-eye",
    path: "/assets/defy-eye.mp4",
    webmPath: "/assets/defy-eye.webm",
    poster: "/assets/defy-eye-poster.jpg",
    role: "defy-eye-macro",
    orientation: "landscape",
    alt: "Extreme macro of a kohl-lined eye blinking slowly beside a sculpted gold nose stud",
    width: 1280,
    height: 720,
    originalFilename: "Woman_blinking_with_kohl_eye_f5572e3c.mp4",
  },
  textileMacro: {
    id: "textile-macro",
    path: "/assets/textile-macro.mp4",
    webmPath: "/assets/textile-macro.webm",
    poster: "/assets/textile-macro-poster.jpg",
    role: "textile-macro",
    orientation: "landscape",
    alt: "Macro close-up of undulating black mulberry silk and hand-beaten antique gold zari brocade",
    width: 1280,
    height: 720,
    originalFilename: "Black_silk_fabric_moving_4c6fcb5b.mp4",
  },
  runway: {
    id: "runway",
    path: "/assets/runway.mp4",
    webmPath: "/assets/runway.webm",
    poster: "/assets/runway-poster.jpg",
    role: "runway",
    orientation: "landscape",
    alt: "Five models walking in formation through a vaulted stone atrium illuminated by high clerestory light beams",
    width: 1280,
    height: 720,
    originalFilename: "Models_walking_in_cathedral_atrium_05f86ae5.mp4",
  },
  inkBrush: {
    id: "ink-brush",
    path: "/assets/ink-brush.png",
    webpPath: "/assets/ink-brush.webp",
    role: "ink-brush-mask",
    orientation: "landscape",
    alt: "Hand-painted black sumi ink brush stroke mask",
    width: 1140,
    height: 545,
    originalFilename: "Sumi_ink_brush_stroke_on_c106c114.png",
  },
  lookbook1: {
    id: "lookbook-1",
    path: "/assets/lookbook-1.png",
    webpPath: "/assets/lookbook-1.webp",
    avifPath: "/assets/lookbook-1.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 01 — Structured camel wool overcoat layered over hand-knitted ivory rib and charcoal pleat trousers",
    width: 1376,
    height: 768,
    originalFilename: "Model_wearing_lookbook_outfit_1aba4c89.png",
  },
  lookbook2: {
    id: "lookbook-2",
    path: "/assets/lookbook-2.png",
    webpPath: "/assets/lookbook-2.webp",
    avifPath: "/assets/lookbook-2.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 02 — Double-breasted raw khadi blazer and wide-leg tailored trouser in warm bone",
    width: 1376,
    height: 768,
    originalFilename: "Woman_wearing_lookbook_outfit_89533068.png",
  },
  lookbook3: {
    id: "lookbook-3",
    path: "/assets/lookbook-3.png",
    webpPath: "/assets/lookbook-3.webp",
    avifPath: "/assets/lookbook-3.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 03 — Charcoal Chanderi silk saree with hand-woven Kadwa gold zari border and mandarin collar",
    width: 1280,
    height: 720,
    originalFilename: "Fashion_models_in_concrete_setting_b38fb7a5.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated high-res studio still of the Charcoal Chanderi Zari Saree",
  },
  lookbook4: {
    id: "lookbook-4",
    path: "/assets/lookbook-4.png",
    webpPath: "/assets/lookbook-4.webp",
    avifPath: "/assets/lookbook-4.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 04 — Midnight Banarasi silk pallu with hand-beaten zari edging, close portrait study",
    width: 1280,
    height: 720,
    originalFilename: "Model_turns_head_slowly_ea5f62d7.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated high-res studio portrait still",
  },
  lookbook5: {
    id: "lookbook-5",
    path: "/assets/lookbook-5.png",
    webpPath: "/assets/lookbook-5.webp",
    avifPath: "/assets/lookbook-5.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 05 — Slate architectural draped saree-suit from the Cathedral Atrium runway",
    width: 1280,
    height: 720,
    originalFilename: "Models_walking_in_cathedral_atrium_05f86ae5.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated high-res runway still",
  },
  lookbook6: {
    id: "lookbook-6",
    path: "/assets/lookbook-6.png",
    webpPath: "/assets/lookbook-6.webp",
    avifPath: "/assets/lookbook-6.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 06 — Ivory raw-silk structured blazer integrated with a hand-pleated dhoti saree",
    width: 1280,
    height: 720,
    originalFilename: "Model_walking_in_saree_jacket_159c4566.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated high-res studio still of the Ivory Saree-Jacket",
  },
  lookbook7: {
    id: "lookbook-7",
    path: "/assets/lookbook-7.png",
    webpPath: "/assets/lookbook-7.webp",
    avifPath: "/assets/lookbook-7.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 07 — Obsidian organza saree with silver-gold zari butis in brutalist concrete light",
    width: 1280,
    height: 720,
    originalFilename: "Figure_walking_in_concrete_hall_c516e68a.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated high-res architectural still",
  },
  lookbook8: {
    id: "lookbook-8",
    path: "/assets/lookbook-8.png",
    webpPath: "/assets/lookbook-8.webp",
    avifPath: "/assets/lookbook-8.avif",
    role: "lookbook-still",
    orientation: "landscape",
    alt: "Look 08 — Zari Archival Study: hand-spun black mulberry silk and real gold-dipped silver thread",
    width: 1280,
    height: 720,
    originalFilename: "Black_silk_fabric_moving_4c6fcb5b.mp4 (frame)",
    isPlaceholder: true,
    todo: "Replace with dedicated macro textile still",
  },
};
