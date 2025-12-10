export default function decorate(block) {
  // Expect the first cell to contain the link created by authors via RTE
  const anchor = block.querySelector('a');
  if (!anchor) return;

  // If an extra config cell is present (Id), use it to set the anchor id
  const cells = [...block.children];
  // Convention: first cell = link content, second cell (optional) = Id
  const idCell = cells[1];
  const idValue = idCell?.textContent?.trim();

  if (idValue) {
    anchor.setAttribute('id', idValue);
  }

  // Clean up config cell if it exists
  idCell?.remove();
}
