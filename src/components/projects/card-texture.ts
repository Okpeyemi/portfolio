/**
 * Dessine la carte d'un projet : une affiche typographique, dans les
 * couleurs et les polices du site. On y lit d'abord le nom du projet, puis
 * ce qu'il est ; le résultat ou la technique passe en ligne du bas.
 * Vos projets n'ont pas tous une capture d'écran ; cette affiche en tient
 * lieu, et se remplace par une image si vous en fournissez une.
 */

import * as THREE from "three";

import type { Project } from "@/content/projects";

export const CARD_WIDTH = 1280;
export const CARD_HEIGHT = 720;

const PAPER = "#f2f0e6";
const INK = "#0b0b0b";
const INK_DIM = "rgba(11, 11, 11, 0.6)";
const MARGIN = 72;
const INNER = CARD_WIDTH - MARGIN * 2;

/** Coupe un texte en lignes qui tiennent dans la largeur donnée. */
function wrap(context: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const attempt = line ? `${line} ${word}` : word;
    if (line && context.measureText(attempt).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = attempt;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawCard(
  project: Project,
  position: number,
  total: number,
  fonts: { display: string; text: string },
) {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const display = (weight: number, size: number) =>
    `${weight} ${size}px ${fonts.display}`;
  const text = (weight: number, size: number) =>
    `${weight} ${size}px ${fonts.text}`;

  context.fillStyle = PAPER;
  context.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
  context.textBaseline = "alphabetic";

  // Ligne du haut : numéro à gauche, domaine à droite.
  context.fillStyle = INK;
  context.font = display(700, 32);
  context.textAlign = "left";
  context.fillText(
    `${String(position + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    MARGIN,
    MARGIN + 24,
  );
  context.font = text(500, 30);
  context.textAlign = "right";
  context.fillStyle = INK_DIM;
  context.fillText(project.kind, CARD_WIDTH - MARGIN, MARGIN + 24);

  // Le nom du projet : aussi grand que possible, sur deux lignes au plus.
  context.textAlign = "left";
  let nameSize = 190;
  let nameLines: string[] = [];
  for (; nameSize >= 70; nameSize -= 6) {
    context.font = display(800, nameSize);
    context.letterSpacing = `${-nameSize * 0.04}px`;
    nameLines = wrap(context, project.name, INNER);
    const fits = nameLines.every(
      (line) => context.measureText(line).width <= INNER,
    );
    if (fits && nameLines.length <= 2 && nameLines.length * nameSize <= 300) {
      break;
    }
  }
  const nameStep = nameSize * 0.92;

  // Ce qu'est le projet, juste dessous.
  const taglineSize = 46;
  context.letterSpacing = "0px";
  context.font = display(600, taglineSize);
  const taglineLines = wrap(context, project.tagline, INNER);
  const taglineStep = taglineSize * 1.2;

  // Le bloc nom + description est centré entre la ligne du haut et le filet.
  const zoneTop = 140;
  const zoneBottom = CARD_HEIGHT - MARGIN - 92;
  const gap = 34;
  const blockHeight =
    nameLines.length * nameStep + gap + taglineLines.length * taglineStep;
  let y = zoneTop + (zoneBottom - zoneTop - blockHeight) / 2;

  context.fillStyle = INK;
  context.font = display(800, nameSize);
  context.letterSpacing = `${-nameSize * 0.04}px`;
  for (const line of nameLines) {
    y += nameStep;
    context.fillText(line, MARGIN - nameSize * 0.03, y - nameSize * 0.12);
  }
  context.letterSpacing = "0px";
  context.font = display(600, taglineSize);
  context.fillStyle = INK_DIM;
  y += gap;
  for (const line of taglineLines) {
    y += taglineStep;
    context.fillText(line, MARGIN, y - taglineSize * 0.28);
  }

  // Ligne du bas : un filet, puis le résultat ou la technique, et l'année.
  context.fillStyle = INK;
  context.fillRect(MARGIN, CARD_HEIGHT - MARGIN - 62, INNER, 3);
  context.font = text(500, 32);
  context.fillText(project.proof, MARGIN, CARD_HEIGHT - MARGIN);
  context.textAlign = "right";
  context.font = display(700, 32);
  context.fillText(project.year, CARD_WIDTH - MARGIN, CARD_HEIGHT - MARGIN);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
