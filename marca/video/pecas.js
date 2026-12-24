// Peças de animação das marcas do Kadu. Tudo é função do tempo t (segundos), para a skill reels-motion.
window.PECAS = (() => {
  const palco = document.getElementById('palco');
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, p) => a + (b - a) * p;
  /** Progresso 0 a 1 a partir de `ini`, com curva do MOTOR. */
  const ir = (t, ini, dur = 0.5, curva = 'expoSaida') => MOTOR.curvas[curva](lim((t - ini) / dur));
  /** Igual, mas passa do ponto e volta (peso de objeto). */
  const quique = (t, ini, dur = 0.5) => { const x = (t - ini) / dur; return x <= 0 ? 0 : 1 - Math.exp(-5.2 * x) * Math.cos(9.2 * x); };

  function el(html = '', pai = palco, css = '', classe = '') {
    const d = document.createElement('div');
    d.className = `peca ${classe}`; d.innerHTML = html; d.style.cssText = css; pai.append(d);
    return d;
  }
  /** Posição, escala, giro (graus) e opacidade de uma peça. */
  function poe(no, { x = 0, y = 0, s = 1, sx = s, sy = s, r = 0, o = 1 } = {}) {
    no.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;
    no.style.opacity = o; no.style.visibility = o <= 0.001 ? 'hidden' : 'visible';
  }
  const mostra = (no, sim) => { no.style.visibility = sim ? 'visible' : 'hidden'; };

  /** Título que sobe palavra por palavra. `*palavra*` usa a cor de destaque da marca. */
  function titulo(linhas, { x = 90, y = 300, tam = 120, largura = 900, alinha = 'left', classe = 'titulo', pai = palco, css = '' } = {}) {
    const html = linhas.map((l) => `<div class="linha">${l.split(' ').map((p) => {
      const forte = /^\*.*\*[.,!?]?$/.test(p), limpo = p.replace(/\*/g, '');
      return `<span class="mascara"><span class="palavra">${forte ? `<em>${limpo}</em>` : limpo}</span></span>`;
    }).join(' ')}</div>`).join('');
    const no = el(html, pai, `left:${x}px;top:${y}px;width:${largura}px;font-size:${tam}px;text-align:${alinha};${css}`, classe);
    const nos = [...no.querySelectorAll('.palavra')];
    return { no, anima(t, ini, fim = 1e9, { passo = 0.07, dur = 0.55 } = {}) {
      mostra(no, t >= ini && t < fim);
      nos.forEach((n, i) => {
        const p = ir(t, ini + i * passo, dur, 'premium'), q = ir(t, fim - 0.3, 0.3, 'entrada');
        n.style.transform = `translateY(${(1 - p) * 125 - q * 125}%)`;
      });
    } };
  }
  return { palco, lim, mix, ir, quique, el, poe, mostra, titulo };
})();
