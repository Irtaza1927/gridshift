// generates a shareable png card summarizing the current recommendation
// drawn with the native canvas api so no extra dependency is pulled in
// the card uses a social share friendly 1200 by 630 dimension

const CARD_WIDTH = 1200
const CARD_HEIGHT = 630

// builds the card image and returns a data url ready to attach to an anchor element
export function generateShareCard({ applianceLabel, timeLabel, savingsGrams, regionLabel }) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0A0F0D'
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  const grad = ctx.createRadialGradient(CARD_WIDTH / 2, 0, 0, CARD_WIDTH / 2, 0, CARD_WIDTH)
  grad.addColorStop(0, 'rgba(0, 255, 136, 0.18)')
  grad.addColorStop(1, 'rgba(0, 255, 136, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  drawLeaf(ctx, 72, 60, 42)

  ctx.fillStyle = '#E8F5EE'
  ctx.font = 'bold 36px "Space Grotesk", sans-serif'
  ctx.fillText('GridShift', 136, 92)

  ctx.fillStyle = '#8A9A91'
  ctx.font = '22px Inter, sans-serif'
  ctx.fillText('The greenest moment to power on today', 72, 206)

  ctx.fillStyle = '#E8F5EE'
  ctx.font = 'bold 56px "Space Grotesk", sans-serif'
  ctx.fillText(`Run your ${applianceLabel.toLowerCase()} at`, 72, 284)

  ctx.fillStyle = '#00FF88'
  ctx.font = 'bold 170px "Space Grotesk", sans-serif'
  ctx.fillText(timeLabel, 72, 450)

  ctx.fillStyle = '#E8F5EE'
  ctx.font = 'bold 44px "Space Grotesk", sans-serif'
  ctx.fillText(`Save ${Math.round(savingsGrams)} g CO2`, 72, 516)

  ctx.fillStyle = '#8A9A91'
  ctx.font = '20px Inter, sans-serif'
  ctx.fillText(`${regionLabel}  ·  Data: NESO Carbon Intensity API`, 72, 580)

  return canvas.toDataURL('image/png')
}

// triggers a browser download of the generated card as a png file
// waits for web fonts to be ready so the brand typeface actually reaches the image
export async function downloadShareCard(args) {
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready } catch { /* ignore font load failure */ }
  }
  const dataUrl = generateShareCard(args)
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `gridshift-${Date.now()}.png`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// draws the small leaf mark used on the card header in brand green
function drawLeaf(ctx, cx, cy, size) {
  ctx.fillStyle = '#00FF88'
  ctx.beginPath()
  ctx.moveTo(cx, cy - size)
  ctx.bezierCurveTo(cx + size, cy - size, cx + size, cy + size, cx, cy + size)
  ctx.bezierCurveTo(cx - size, cy + size, cx - size, cy - size, cx, cy - size)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = '#0A0F0D'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(cx - size * 0.4, cy + size * 0.3)
  ctx.lineTo(cx + size * 0.4, cy - size * 0.3)
  ctx.stroke()
}
