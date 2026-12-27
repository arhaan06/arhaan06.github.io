{
  const $ = id => document.getElementById(id);

  // Stereo geometry: half the 120 mm baseline over tan(toe-in) gives the meeting distance.
  const HALF = 60, TOP = 34, DESIGN = 28;
  const draw = () => {
    const deg = +$('toe').value;
    const depth = HALF / Math.tan(deg * Math.PI / 180);
    const y = TOP + depth, mm = Math.round(depth);
    $('camL').setAttribute('transform', `translate(140 ${TOP}) rotate(${-deg})`);
    $('camR').setAttribute('transform', `translate(260 ${TOP}) rotate(${deg})`);
    $('axes').setAttribute('d', `M140 ${TOP}L200 ${y}L260 ${TOP}`);
    $('depth').setAttribute('d', `M320 ${TOP}V${y}M314 ${TOP}h12M314 ${y}h12`);
    $('meet').setAttribute('cy', y);
    $('depthText').setAttribute('y', TOP + depth / 2 + 4);
    $('depthText').textContent = `${mm} mm`;
    $('toeOut').textContent = `${deg}°`;
    $('toeNote').textContent = deg === DESIGN
      ? `As designed: the views meet about ${mm} mm from the baseline. Drag to see why the angle matters.`
      : `At ${deg}° the views meet about ${mm} mm out, ${deg > DESIGN ? 'closer' : 'farther'} than the 28° design.`;
  };
  $('toe').addEventListener('input', draw);
  draw();

  $('copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText('arhaans2@illinois.edu'); b.textContent = 'Email copied'; }
    catch { b.textContent = 'Select the address above to copy'; }
    setTimeout(() => b.textContent = 'Copy email', 2500);
  });
}
